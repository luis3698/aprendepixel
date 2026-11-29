import { eq } from 'drizzle-orm'
import { users } from '../../database/schema'

/** POST /api/auth/login — mensaje genérico ante cualquier fallo; tiempo constante si el correo no existe. */
export default defineEventHandler(async (event) => {
  const { email, password } = await readValidated(event, loginSchema)
  await assertRateLimit(event, 'login', email)

  const [u] = await useDb()
    .select({ id: users.id, passwordHash: users.passwordHash, status: users.status })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)

  const valid = await verifyPassword(u?.passwordHash ?? null, password)
  if (!u || !valid || u.status === 'deleted' || u.status === 'suspended') {
    throw createError({ statusCode: 401, statusMessage: 'Correo o contraseña incorrectos.' })
  }

  await useDb().update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, u.id))
  await createSession(event, u.id)
  return { ok: true, status: u.status }
})
