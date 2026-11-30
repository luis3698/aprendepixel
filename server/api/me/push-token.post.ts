import { z } from 'zod'
import { pushTokens } from '../../database/schema'

/** POST /api/me/push-token — guarda el token de notificaciones de este navegador. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { token } = await readValidated(event, z.object({ token: z.string().trim().min(20).max(512).regex(/^[\w\-:]+$/, 'Token inválido.') }))
  const userAgent = (getHeader(event, 'user-agent') ?? '').slice(0, 255) || null
  const now = new Date()
  // Si el token era de otra cuenta en este mismo navegador, pasa a la cuenta actual.
  await useDb()
    .insert(pushTokens)
    .values({ userId: user.id, token, userAgent, lastSeenAt: now })
    .onDuplicateKeyUpdate({ set: { userId: user.id, userAgent, lastSeenAt: now } })
  return { ok: true }
})
