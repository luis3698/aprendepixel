import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { profiles } from '../../database/schema'

/** PATCH /api/profile/avatar — cambia el avatar (solo libres o desbloqueados). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { avatarCode } = await readValidated(event, z.object({ avatarCode: z.string().min(1).max(40) }))
  const avatarId = await usableAvatarId(user.id, avatarCode)
  await useDb().update(profiles).set({ avatarId }).where(eq(profiles.userId, user.id))
  return { ok: true }
})
