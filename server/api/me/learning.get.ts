import { and, desc, eq, isNull, lte, sql } from 'drizzle-orm'
import { courses, enrollments, lessonProgress, lessons, modules, reviewItems } from '../../database/schema'

/** GET /api/me/learning — resumen de progreso y "continuar estudiando" del estudiante en sesión. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const db = useDb()

  const rows = await db
    .select({
      slug: courses.slug,
      title: courses.title,
      completedAt: enrollments.completedAt,
      lastActivityAt: enrollments.lastActivityAt,
      total: sql<number>`(SELECT COUNT(*) FROM ${lessons} l JOIN ${modules} m ON m.id = l.module_id WHERE m.course_id = ${courses.id})`,
      done: sql<number>`(SELECT COUNT(*) FROM ${lessonProgress} lp JOIN ${lessons} l ON l.id = lp.lesson_id JOIN ${modules} m ON m.id = l.module_id
                         WHERE m.course_id = ${courses.id} AND lp.user_id = ${user.id} AND lp.status = 'completed')`,
      nextLessonKey: sql<string | null>`(SELECT l.\`key\` FROM ${lessons} l JOIN ${modules} m ON m.id = l.module_id
                         LEFT JOIN ${lessonProgress} lp ON lp.lesson_id = l.id AND lp.user_id = ${user.id}
                         WHERE m.course_id = ${courses.id} AND (lp.status IS NULL OR lp.status <> 'completed')
                         ORDER BY m.position, l.position LIMIT 1)`,
    })
    .from(enrollments)
    .innerJoin(courses, eq(courses.id, enrollments.courseId))
    .where(and(eq(enrollments.userId, user.id), eq(courses.status, 'published'), visibleTo('course_id', courses.id, await viewerFor(event))))
    .orderBy(desc(enrollments.lastActivityAt))

  const list = rows.map((r) => {
    const total = Number(r.total)
    const done = Number(r.done)
    return {
      slug: r.slug,
      title: r.title,
      completed: !!r.completedAt,
      pct: total ? Math.round((done / total) * 100) : 0,
      nextLessonKey: r.nextLessonKey,
    }
  })
  const [review] = await db
    .select({ due: sql<number>`COUNT(*)` })
    .from(reviewItems)
    .where(and(eq(reviewItems.userId, user.id), isNull(reviewItems.masteredAt), lte(reviewItems.dueDate, colombiaDate())))

  return {
    reviewDue: Number(review?.due ?? 0),
    coursesStarted: list.length,
    coursesCompleted: list.filter((c) => c.completed).length,
    lessonsCompleted: rows.reduce((n, r) => n + Number(r.done), 0),
    courses: list,
  }
})
