import { and, asc, eq } from 'drizzle-orm'
import { learningPathCourses, learningPaths } from '../../database/schema'

/** GET /api/paths — rutas de aprendizaje publicadas con progreso del estudiante (si hay sesión). */
export default defineEventHandler(async (event) => {
  const db = useDb()
  const user = await getSessionUser(event)
  const viewer = await viewerFor(event)
  const paths = await db
    .select()
    .from(learningPaths)
    .where(and(eq(learningPaths.status, 'published'), visibleTo('path_id', learningPaths.id, viewer)))
    .orderBy(asc(learningPaths.sortOrder))
  const links = await db.select().from(learningPathCourses).orderBy(asc(learningPathCourses.position))
  const progress = await courseProgressMap(user?.id ?? null, [...new Set(links.map((l) => l.courseId))])

  return paths.map((p) => {
    const courseIds = links.filter((l) => l.pathId === p.id).map((l) => l.courseId)
    const stats = courseIds.map((id) => progress.get(id) ?? { total: 0, done: 0, completed: false, enrolled: false })
    const total = stats.reduce((n, s) => n + s.total, 0)
    const done = stats.reduce((n, s) => n + s.done, 0)
    return {
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      courseCount: courseIds.length,
      lessonCount: total,
      completedCourses: stats.filter((s) => s.completed).length,
      pct: user && total ? Math.round((done / total) * 100) : null,
    }
  })
})
