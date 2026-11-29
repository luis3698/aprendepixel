import { and, eq } from 'drizzle-orm'
import { classGroupAssignments, courses } from '../../../../../database/schema'

/** DELETE /api/teacher/groups/:id/assignments/:slug — quita un curso asignado (no borra el progreso de nadie). */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const db = useDb()
  const [course] = await db.select({ id: courses.id }).from(courses).where(eq(courses.slug, getRouterParam(event, 'slug') ?? ''))
  if (course) await db.delete(classGroupAssignments).where(and(eq(classGroupAssignments.groupId, group.id), eq(classGroupAssignments.courseId, course.id)))
  return { ok: true }
})
