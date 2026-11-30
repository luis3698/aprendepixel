import { and, asc, eq, inArray, like, lte, or, sql } from 'drizzle-orm'
import { z } from 'zod'
import { courseGrades, courses, enrollments, grades, lessonProgress, lessons, modules, subjectAreas } from '../../database/schema'

const querySchema = z.object({
  area: z.enum(['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles']).optional(),
  grade: z.coerce.number().int().min(1).max(11).optional(),
  difficulty: z.coerce.number().int().min(1).max(5).optional(),
  maxMinutes: z.coerce.number().int().min(1).optional(),
  q: z.string().trim().max(80).optional(),
})

/** GET /api/courses — catálogo público con filtros; incluye progreso si hay sesión. */
export default defineEventHandler(async (event) => {
  const parsed = querySchema.safeParse(getQuery(event))
  if (!parsed.success) throw createError({ statusCode: 400, statusMessage: 'Filtros inválidos.' })
  const f = parsed.data
  const db = useDb()

  const conditions = [eq(courses.status, 'published'), visibleTo('course_id', courses.id, await viewerFor(event))]
  if (f.area) conditions.push(eq(subjectAreas.code, f.area))
  if (f.difficulty) conditions.push(eq(courses.difficulty, f.difficulty))
  if (f.maxMinutes) conditions.push(lte(courses.estimatedMinutes, f.maxMinutes))
  if (f.q) {
    const term = `%${f.q.replace(/[%_\\]/g, '\\$&')}%`
    conditions.push(or(like(courses.title, term), like(courses.summary, term))!)
  }
  if (f.grade) {
    conditions.push(
      inArray(
        courses.id,
        db.select({ id: courseGrades.courseId }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(eq(grades.number, f.grade)),
      ),
    )
  }

  const rows = await db
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      summary: courses.summary,
      difficulty: courses.difficulty,
      estimatedMinutes: courses.estimatedMinutes,
      isDemo: courses.isDemo,
      areaCode: subjectAreas.code,
      areaKids: subjectAreas.nameKids,
      areaTeen: subjectAreas.nameTeen,
      areaColor: subjectAreas.color,
      lessonCount: sql<number>`(SELECT COUNT(*) FROM ${lessons} JOIN ${modules} ON ${modules.id} = ${lessons.moduleId} WHERE ${modules.courseId} = ${courses.id})`,
    })
    .from(courses)
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .where(and(...conditions))
    .orderBy(asc(subjectAreas.sortOrder), asc(courses.title))

  if (!rows.length) return []
  const ids = rows.map((r) => r.id)
  const gradeRows = await db
    .select({ courseId: courseGrades.courseId, number: grades.number })
    .from(courseGrades)
    .innerJoin(grades, eq(grades.id, courseGrades.gradeId))
    .where(inArray(courseGrades.courseId, ids))

  // Progreso del estudiante (solo si hay sesión).
  const user = await getSessionUser(event)
  const progress = new Map<number, { done: number; completed: boolean }>()
  if (user) {
    const enr = await db.select().from(enrollments).where(and(eq(enrollments.userId, user.id), inArray(enrollments.courseId, ids)))
    const done = await db
      .select({ courseId: modules.courseId, n: sql<number>`COUNT(*)` })
      .from(lessonProgress)
      .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
      .innerJoin(modules, eq(modules.id, lessons.moduleId))
      .where(and(eq(lessonProgress.userId, user.id), eq(lessonProgress.status, 'completed'), inArray(modules.courseId, ids)))
      .groupBy(modules.courseId)
    for (const e of enr) progress.set(e.courseId, { done: Number(done.find((d) => d.courseId === e.courseId)?.n ?? 0), completed: !!e.completedAt })
  }

  return rows.map(({ id, lessonCount, ...r }) => {
    const p = progress.get(id)
    const total = Number(lessonCount)
    return {
      ...r,
      lessonCount: total,
      grades: gradeRows.filter((g) => g.courseId === id).map((g) => g.number).sort((a, b) => a - b),
      progress: p ? { enrolled: true, pct: total ? Math.round((p.done / total) * 100) : 0, completed: p.completed } : null,
    }
  })
})
