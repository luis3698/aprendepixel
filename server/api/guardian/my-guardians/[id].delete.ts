import { and, eq } from 'drizzle-orm'
import { guardianLinks, users } from '../../../database/schema'

/** DELETE /api/guardian/my-guardians/:id — el ESTUDIANTE desvincula a un acudiente. */
export default defineEventHandler(async (event) => {
  const student = await requireUser(event)
  const db = useDb()
  const [g] = await db.select({ id: users.id }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (g) {
    await db
      .update(guardianLinks)
      .set({ status: 'revoked', revokedAt: new Date(), revokedByUserId: student.id })
      .where(and(eq(guardianLinks.guardianUserId, g.id), eq(guardianLinks.studentUserId, student.id), eq(guardianLinks.status, 'active')))
  }
  return { ok: true }
})
