import { and, eq } from 'drizzle-orm'
import { classGroupMembers, users } from '../../../../../database/schema'

/** DELETE /api/teacher/groups/:id/members/:member — retira a un estudiante del grupo. */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const db = useDb()
  const [u] = await db.select({ id: users.id }).from(users).where(eq(users.publicId, getRouterParam(event, 'member') ?? ''))
  if (u) await db.delete(classGroupMembers).where(and(eq(classGroupMembers.groupId, group.id), eq(classGroupMembers.studentUserId, u.id)))
  return { ok: true }
})
