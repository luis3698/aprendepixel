import { and, eq } from 'drizzle-orm'
import { classGroupMembers, classGroups } from '../../../database/schema'

/** DELETE /api/groups/:id/membership — el estudiante sale de un grupo cuando quiera. */
export default defineEventHandler(async (event) => {
  const student = await requireUser(event)
  const db = useDb()
  const [g] = await db.select({ id: classGroups.id }).from(classGroups).where(eq(classGroups.publicId, getRouterParam(event, 'id') ?? ''))
  if (g) await db.delete(classGroupMembers).where(and(eq(classGroupMembers.groupId, g.id), eq(classGroupMembers.studentUserId, student.id)))
  return { ok: true }
})
