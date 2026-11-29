import { and, count, desc, eq, inArray, sql } from 'drizzle-orm'
import { assessmentQuestions, assessments, courseGrades, courseReviewEvents, courses, grades, lessons, modules, questionReports, subjectAreas } from '../../../database/schema'

/**
 * GET /api/editor/courses — todos los cursos (cualquier estado) para el panel de editores,
 * con conteos y el último movimiento del historial.
 */
export default defineEventHandler(async (event) => {
  await requireAnyRole(event, ['editor', 'admin'])
  const db = useDb()
  const rows = await db
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      status: courses.status,
      version: courses.version,
      updatedAt: courses.updatedAt,
      areaName: subjectAreas.nameTeen,
      areaColor: subjectAreas.color,
    })
    .from(courses)
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .orderBy(subjectAreas.id, courses.title)
  const ids = rows.map((r) => r.id)
  if (!ids.length) return { courses: [] }

  const [gradeRows, lessonCounts, reportCounts, events] = await Promise.all([
    db.select({ courseId: courseGrades.courseId, number: grades.number }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(inArray(courseGrades.courseId, ids)),
    db.select({ courseId: modules.courseId, n: count() }).from(lessons).innerJoin(modules, eq(modules.id, lessons.moduleId)).where(inArray(modules.courseId, ids)).groupBy(modules.courseId),
    db
      .select({ courseId: assessments.courseId, n: sql<number>`COUNT(DISTINCT ${questionReports.id})` })
      .from(questionReports)
      .innerJoin(assessmentQuestions, eq(assessmentQuestions.questionId, questionReports.questionId))
      .innerJoin(assessments, eq(assessments.id, assessmentQuestions.assessmentId))
      .where(and(inArray(assessments.courseId, ids), eq(questionReports.status, 'open')))
      .groupBy(assessments.courseId),
    db
      .select({ courseId: courseReviewEvents.courseId, action: courseReviewEvents.action, toStatus: courseReviewEvents.toStatus, createdAt: courseReviewEvents.createdAt })
      .from(courseReviewEvents)
      .where(inArray(courseReviewEvents.courseId, ids))
      .orderBy(desc(courseReviewEvents.createdAt), desc(courseReviewEvents.id)),
  ])

  return {
    courses: rows.map((r) => {
      const last = events.find((e) => e.courseId === r.id)
      return {
        slug: r.slug,
        title: r.title,
        status: r.status,
        version: r.version,
        area: r.areaName,
        areaColor: r.areaColor,
        grades: gradeRows.filter((g) => g.courseId === r.id).map((g) => g.number).sort((a, b) => a - b),
        lessonCount: lessonCounts.find((l) => l.courseId === r.id)?.n ?? 0,
        openReports: Number(reportCounts.find((c) => c.courseId === r.id)?.n ?? 0),
        lastEvent: last ? { action: last.action, at: last.createdAt } : null,
        updatedAt: r.updatedAt,
      }
    }),
  }
})
