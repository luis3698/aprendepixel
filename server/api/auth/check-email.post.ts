import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../database/schema'

/**
 * POST /api/auth/check-email → { next: 'login' | 'register' }
 * Requisito RF-01: encaminar según exista o no la cuenta. Para limitar la enumeración de cuentas,
 * la ruta tiene límite estricto de intentos por IP y no devuelve ningún otro dato de la cuenta.
 */
export default defineEventHandler(async (event) => {
  const { email } = await readValidated(event, z.object({ email: emailSchema }))
  await assertRateLimit(event, 'check_email')
  const [u] = await useDb()
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, normalizeEmail(email)))
    .limit(1)
  return { next: u ? 'login' : 'register' } as const
})
