import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { pushTokens } from '../../database/schema'

/** DELETE /api/me/push-token — deja de enviar notificaciones a este navegador. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event, { verified: false })
  const { token } = await readValidated(event, z.object({ token: z.string().trim().min(20).max(512) }))
  await useDb().delete(pushTokens).where(and(eq(pushTokens.userId, user.id), eq(pushTokens.token, token)))
  return { ok: true }
})
