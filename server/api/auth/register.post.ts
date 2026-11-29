import { eq } from 'drizzle-orm'
import { ulid } from 'ulid'
import { consents, profiles, roles, userRoles, users } from '../../database/schema'

/** POST /api/auth/register — crea la cuenta (pendiente), el perfil y envía verificación. */
export default defineEventHandler(async (event) => {
  const data = await readValidated(event, registerSchema)
  await assertRateLimit(event, 'register')
  const db = useDb()

  const [existingAlias] = await db.select({ id: profiles.userId }).from(profiles).where(eq(profiles.alias, data.alias)).limit(1)
  if (existingAlias) {
    throw createError({ statusCode: 409, statusMessage: 'Ese alias ya está en uso. Prueba con otro.', data: { field: 'alias' } })
  }

  const passwordHash = await hashPassword(data.password)
  let userId: number
  try {
    userId = await db.transaction(async (tx) => {
      const [res] = await tx.insert(users).values({ publicId: ulid(), email: data.email, passwordHash, status: 'pending' }).$returningId()
      const id = res!.id
      const [role] = await tx.select({ id: roles.id }).from(roles).where(eq(roles.code, data.accountType))
      await tx.insert(userRoles).values({ userId: id, roleId: role!.id })
      const now = new Date()
      // Docentes y acudientes no necesitan la configuración académica de estudiante.
      await tx.insert(profiles).values({ userId: id, alias: data.alias, onboardingCompletedAt: data.accountType === 'student' ? null : now })
      await tx.insert(consents).values([
        { userId: id, type: 'terms', version: CONSENT_VERSION, grantedAt: now },
        { userId: id, type: 'privacy', version: CONSENT_VERSION, grantedAt: now },
      ])
      return id
    })
  } catch (e: any) {
    if (e?.cause?.code === 'ER_DUP_ENTRY' || e?.code === 'ER_DUP_ENTRY') {
      throw createError({
        statusCode: 409,
        statusMessage: 'No pudimos crear la cuenta con esos datos. Si ya tienes cuenta, inicia sesión.',
      })
    }
    throw e
  }

  await sendVerificationEmail(userId, data.email)
  await createSession(event, userId)
  return { ok: true }
})
