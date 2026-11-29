import { and, eq, isNull } from 'drizzle-orm'
import { assessments, classGroupTestAssignments } from '../../../../../database/schema'

/** DELETE /api/teacher/groups/:id/tests/:key — quita la prueba asignada (los resultados de los estudiantes se conservan). */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const key = getRouterParam(event, 'key') ?? ''
  const db = useDb()
  const [test] = await db.select({ id: assessments.id }).from(assessments).where(and(eq(assessments.key, key), isNull(assessments.courseId)))
  if (!test) throw createError({ statusCode: 404, statusMessage: 'Prueba no encontrada.' })
  await db.delete(classGroupTestAssignments).where(and(eq(classGroupTestAssignments.groupId, group.id), eq(classGroupTestAssignments.assessmentId, test.id)))
  return { ok: true }
})
