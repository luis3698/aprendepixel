import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../database/schema'

/** POST /api/auth/forgot-password — siempre responde igual, exista o no la cuenta. */
export default defineEventHandler(async (event) => {
  const { email } = await readValidated(event, z.object({ email: emailSchema }))
  await assertRateLimit(event, 'password_reset', email)

  const [u] = await useDb().select({ id: users.id, status: users.status }).from(users).where(eq(users.email, email)).limit(1)
  if (u && (u.status === 'active' || u.status === 'pending')) {
    await sendPasswordResetEmail(u.id, email)
  }
  return { ok: true }
})
