import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { consents, profiles } from '../../../../database/schema'

/**
 * PATCH /api/guardian/students/:id/privacy — el acudiente ajusta la visibilidad del estudiante en los puntajes.
 * El consentimiento queda registrado indicando que lo otorgó (o retiró) el acudiente.
 */
export default defineEventHandler(async (event) => {
  const { guardian, studentId } = await getLinkedStudent(event)
  const { rankingVisibility } = await readValidated(event, z.object({ rankingVisibility: z.enum(['private', 'school', 'public']) }))
  const now = new Date()
  await useDb().transaction(async (tx) => {
    await tx.update(profiles).set({ rankingVisibility }).where(eq(profiles.userId, studentId))
    await tx
      .update(consents)
      .set({ revokedAt: now })
      .where(and(eq(consents.userId, studentId), eq(consents.type, 'ranking_public'), isNull(consents.revokedAt)))
    if (rankingVisibility !== 'private') {
      await tx.insert(consents).values({ userId: studentId, type: 'ranking_public', version: CONSENT_VERSION, grantedAt: now, grantedByUserId: guardian.id })
    }
  })
  return { ok: true }
})
