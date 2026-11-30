import { and, asc, eq, inArray } from 'drizzle-orm'
import { courseGrades, courses, grades, learningPathCourses, learningPaths, subjectAreas } from '../../database/schema'

/** GET /api/paths/:slug — cursos de la ruta, en orden, con el progreso del estudiante. */
export default defineEventHandler(async (event) => {
  const db = useDb()
  const user = await getSessionUser(event)
  const viewer = await viewerFor(event)
  const [path] = await db
    .select()
    .from(learningPaths)
    .where(and(eq(learningPaths.slug, getRouterParam(event, 'slug') ?? ''), eq(learningPaths.status, 'published'), visibleTo('path_id', learningPaths.id, viewer)))
  if (!path) throw createError({ statusCode: 404, statusMessage: 'Ruta no encontrada.' })

  const rows = await db
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      summary: courses.summary,
      minutes: courses.estimatedMinutes,
      areaKids: subjectAreas.nameKids,
      areaTeen: subjectAreas.nameTeen,
      areaColor: subjectAreas.color,
      position: learningPathCourses.position,
    })
    .from(learningPathCourses)
    .innerJoin(courses, eq(courses.id, learningPathCourses.courseId))
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .where(and(eq(learningPathCourses.pathId, path.id), eq(courses.status, 'published'), visibleTo('course_id', courses.id, viewer)))
    .orderBy(asc(learningPathCourses.position))
  const ids = rows.map((r) => r.id)
  const [gradeRows, progress] = await Promise.all([
    ids.length ? db.select({ courseId: courseGrades.courseId, n: grades.number }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(inArray(courseGrades.courseId, ids)) : [],
    courseProgressMap(user?.id ?? null, ids),
  ])

  const list = rows.map(({ id, areaKids, areaTeen, ...r }) => {
    const p = progress.get(id) ?? { total: 0, done: 0, completed: false, enrolled: false }
    const g = gradeRows.filter((x) => x.courseId === id).map((x) => x.n).sort((a, b) => a - b)
    return {
      ...r,
      // Nombre del área adecuado a la edad: primaria usa el nombre amigable.
      areaName: g.length && Math.max(...g) <= 5 ? areaKids : areaTeen,
      grades: g,
      lessonCount: p.total,
      progress: user ? { pct: p.total ? Math.round((p.done / p.total) * 100) : 0, completed: p.completed, enrolled: p.enrolled } : null,
    }
  })
  const total = list.reduce((n, c) => n + c.lessonCount, 0)
  const done = list.reduce((n, c) => n + (c.progress ? Math.round((c.progress.pct / 100) * c.lessonCount) : 0), 0)

  return {
    slug: path.slug,
    title: path.title,
    summary: path.summary,
    descriptionHtml: renderMd(path.descriptionMd),
    courses: list,
    pct: user && total ? Math.round((done / total) * 100) : null,
    // Continuar: primero el curso ya empezado y sin terminar; si no hay, el primero pendiente en orden.
    nextSlug: user
      ? (list.find((c) => c.progress?.enrolled && !c.progress.completed) ?? list.find((c) => !c.progress?.completed))?.slug ?? null
      : list[0]?.slug ?? null,
  }
})
