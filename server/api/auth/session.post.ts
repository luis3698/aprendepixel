import { eq } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { consents, profiles, roles, userRoles, users } from '../../database/schema'

const body = z.object({
  /** ID token que Firebase Authentication entrega al navegador tras ingresar o registrarse. */
  idToken: z.string().min(20).max(4096),
  /** Solo al registrarse: datos del perfil local. */
  register: registerProfileSchema.optional(),
  /** Tras restablecer la contraseña: cierra las demás sesiones abiertas. */
  revokeOthers: z.boolean().optional(),
})

/**
 * POST /api/auth/session — convierte un ingreso de Firebase en una sesión de AprendePixel.
 * Firebase valida la contraseña; el servidor verifica el token, enlaza (o crea) la cuenta local
 * por su uid, sincroniza el correo y su verificación, y abre la sesión propia (cookie HttpOnly).
 */
export default defineEventHandler(async (event) => {
  const data = await readValidated(event, body)
  await assertRateLimit(event, 'login')
  const token = await verifyFirebaseToken(data.idToken)
  const email = normalizeEmail(token.email!)
  const verified = token.email_verified === true
  const db = useDb()

  let [user] = await db.select({ id: users.id, email: users.email, status: users.status, emailVerifiedAt: users.emailVerifiedAt }).from(users).where(eq(users.firebaseUid, token.uid))

  if (!user) {
    if (!data.register) {
      throw createError({ statusCode: 404, statusMessage: 'Tu registro no se completó. Vuelve a crear la cuenta con este correo.', data: { code: 'registro_incompleto' } })
    }
    const reg = data.register
    await assertRateLimit(event, 'register')
    const [aliasTaken] = await db.select({ id: profiles.userId }).from(profiles).where(eq(profiles.alias, reg.alias)).limit(1)
    if (aliasTaken) throw createError({ statusCode: 409, statusMessage: 'Ese alias ya está en uso. Prueba con otro.', data: { field: 'alias' } })
    try {
      const id = await db.transaction(async (tx) => {
        const now = new Date()
        const [res] = await tx
          .insert(users)
          .values({ publicId: ulid(), firebaseUid: token.uid, email, status: verified ? 'active' : 'pending', emailVerifiedAt: verified ? now : null })
          .$returningId()
        const [role] = await tx.select({ id: roles.id }).from(roles).where(eq(roles.code, reg.accountType))
        await tx.insert(userRoles).values({ userId: res!.id, roleId: role!.id })
        // Docentes y acudientes no necesitan la configuración académica de estudiante.
        await tx.insert(profiles).values({ userId: res!.id, alias: reg.alias, onboardingCompletedAt: reg.accountType === 'student' ? null : now })
        await tx.insert(consents).values([
          { userId: res!.id, type: 'terms', version: CONSENT_VERSION, grantedAt: now },
          { userId: res!.id, type: 'privacy', version: CONSENT_VERSION, grantedAt: now },
        ])
        return res!.id
      })
      user = { id, email, status: verified ? 'active' : 'pending', emailVerifiedAt: verified ? new Date() : null }
    } catch (e: any) {
      if (e?.cause?.code === 'ER_DUP_ENTRY' || e?.code === 'ER_DUP_ENTRY') {
        throw createError({ statusCode: 409, statusMessage: 'No pudimos crear la cuenta con esos datos. Si ya tienes cuenta, inicia sesión.' })
      }
      throw e
    }
  } else {
    if (user.status === 'suspended' || user.status === 'deleted') throw createError({ statusCode: 403, statusMessage: 'Esta cuenta no está disponible.' })
    // Sincroniza el correo (si se cambió en Firebase) y su verificación.
    const patch: Partial<typeof users.$inferInsert> = { lastLoginAt: new Date() }
    if (user.email !== email) patch.email = email
    if (verified && !user.emailVerifiedAt) {
      patch.emailVerifiedAt = new Date()
      if (user.status === 'pending') patch.status = 'active'
    }
    try {
      await db.update(users).set(patch).where(eq(users.id, user.id))
    } catch (e: any) {
      if (e?.cause?.code === 'ER_DUP_ENTRY' || e?.code === 'ER_DUP_ENTRY') throw createError({ statusCode: 409, statusMessage: 'Ese correo ya pertenece a otra cuenta.' })
      throw e
    }
    if (patch.status) user.status = patch.status
  }

  if (data.revokeOthers) await revokeAllSessions(user.id)
  // Una sola sesión por ingreso: si ya había una en este navegador, se reemplaza.
  await revokeCurrentSession(event)
  await createSession(event, user.id)
  return { status: user.status }
})
