import { and, eq } from 'drizzle-orm'
import { guardianLinks } from '../../../../database/schema'

/** DELETE /api/guardian/students/:id — el acudiente deja de acompañar a un estudiante. */
export default defineEventHandler(async (event) => {
  const { guardian, studentId } = await getLinkedStudent(event)
  await useDb()
    .update(guardianLinks)
    .set({ status: 'revoked', revokedAt: new Date(), revokedByUserId: guardian.id })
    .where(and(eq(guardianLinks.guardianUserId, guardian.id), eq(guardianLinks.studentUserId, studentId)))
  return { ok: true }
})
