import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { consents, profiles } from '../../database/schema'

/** PATCH /api/profile/privacy — visibilidad en puntajes; registra o revoca el consentimiento. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { rankingVisibility } = await readValidated(event, z.object({ rankingVisibility: z.enum(['private', 'school', 'public']) }))
  const now = new Date()

  await useDb().transaction(async (tx) => {
    await tx.update(profiles).set({ rankingVisibility }).where(eq(profiles.userId, user.id))
    await tx
      .update(consents)
      .set({ revokedAt: now })
      .where(and(eq(consents.userId, user.id), eq(consents.type, 'ranking_public'), isNull(consents.revokedAt)))
    if (rankingVisibility !== 'private') {
      await tx.insert(consents).values({ userId: user.id, type: 'ranking_public', version: CONSENT_VERSION, grantedAt: now })
    }
  })
  return { ok: true }
})
