import { randomBytes } from 'node:crypto'
import { eq, inArray } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { accountPackages, profiles, roles, userRoles, users } from '../../../../database/schema'

const body = z.object({
  role: z.enum(['student', 'teacher']),
  rows: z.array(z.object({ email: emailSchema, alias: aliasSchema })).min(1, 'Agrega al menos una cuenta.').max(200, 'Máximo 200 cuentas por vez.'),
})

/**
 * POST /api/admin/packages/:id/accounts — crea cuentas en bloque vinculadas al paquete.
 * Cada cuenta se crea en Firebase con una contraseña aleatoria que nadie conoce, y Firebase envía a
 * cada correo el enlace para crear su propia contraseña. Devuelve el resultado de cada fila.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const db = useDb()
  const [pkg] = await db.select().from(accountPackages).where(eq(accountPackages.publicId, getRouterParam(event, 'id') ?? ''))
  if (!pkg) throw createError({ statusCode: 404, message: 'Paquete no encontrado.' })
  const [role] = await db.select({ id: roles.id }).from(roles).where(eq(roles.code, data.role))

  // Correos y alias ya usados (una sola consulta).
  const emails = data.rows.map((r) => normalizeEmail(r.email))
  const takenEmails = new Set((await db.select({ e: users.email }).from(users).where(inArray(users.email, emails))).map((r) => r.e))
  const takenAliases = new Set((await db.select({ a: profiles.alias }).from(profiles).where(inArray(profiles.alias, data.rows.map((r) => r.alias)))).map((r) => r.a))

  const results: { email: string; ok: boolean; message: string }[] = []
  const seen = new Set<string>()
  for (const row of data.rows) {
    const email = normalizeEmail(row.email)
    if (seen.has(email) || takenEmails.has(email)) {
      results.push({ email, ok: false, message: 'Correo repetido o ya registrado.' })
      continue
    }
    if (takenAliases.has(row.alias)) {
      results.push({ email, ok: false, message: `El alias «${row.alias}» ya está en uso.` })
      continue
    }
    seen.add(email)
    takenAliases.add(row.alias)
    let uid: string | null = null
    try {
      const fb = await firebaseAuth().createUser({ email, password: `${randomBytes(18).toString('base64url')}9a`, emailVerified: true })
      uid = fb.uid
      const now = new Date()
      await db.transaction(async (tx) => {
        const [res] = await tx.insert(users).values({ publicId: ulid(), firebaseUid: fb.uid, email, status: 'active', emailVerifiedAt: now }).$returningId()
        await tx.insert(userRoles).values({ userId: res!.id, roleId: role!.id })
        await tx.insert(profiles).values({
          userId: res!.id,
          alias: row.alias,
          packageId: pkg.id,
          schoolId: pkg.schoolId,
          onboardingCompletedAt: data.role === 'student' ? null : now,
        })
      })
      uid = null // la cuenta ya quedó creada: si falla el correo, no se deshace
      const sent = await sendFirebasePasswordReset(email).then(() => true).catch(() => false)
      results.push({
        email,
        ok: true,
        message: sent ? 'Cuenta creada; se envió el correo para crear la contraseña.' : 'Cuenta creada, pero no se pudo enviar el correo: usa «Restaurar contraseña» en Usuarios.',
      })
    } catch (e: any) {
      if (uid) await firebaseAuth().deleteUser(uid).catch(() => {})
      const msg = e?.code === 'auth/email-already-exists' ? 'El correo ya tiene una cuenta en Firebase.' : (e?.message ?? 'No se pudo crear la cuenta.')
      results.push({ email, ok: false, message: msg })
    }
  }
  await audit(event, 'package.accounts', 'package', pkg.publicId, `Creó ${results.filter((r) => r.ok).length} de ${results.length} cuenta(s) en «${pkg.name}»`)
  return { created: results.filter((r) => r.ok).length, results }
})
