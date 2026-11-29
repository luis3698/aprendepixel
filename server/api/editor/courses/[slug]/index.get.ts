import { and, asc, desc, eq, inArray } from 'drizzle-orm'
import {
  assessmentQuestions,
  assessments,
  courseGrades,
  courseReviewEvents,
  courses,
  grades,
  lessons,
  modules,
  profiles,
  questionNumericAnswers,
  questionReports,
  questions,
  subjectAreas,
} from '../../../../database/schema'

/**
 * GET /api/editor/courses/:slug — vista de revisión de un curso en cualquier estado:
 * lecciones renderizadas, preguntas con su respuesta correcta, revisiones automáticas,
 * acciones disponibles e historial. Solo editores y administradores.
 */
export default defineEventHandler(async (event) => {
  const user = await requireAnyRole(event, ['editor', 'admin'])
  const db = useDb()
  const [course] = await db
    .select({ course: courses, areaName: subjectAreas.nameTeen, areaColor: subjectAreas.color })
    .from(courses)
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .where(eq(courses.slug, getRouterParam(event, 'slug') ?? ''))
  if (!course) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado' })
  const c = course.course

  const [gradeRows, moduleRows, lessonRows, assessRows, history, checks, submitter, roles] = await Promise.all([
    db.select({ number: grades.number }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(eq(courseGrades.courseId, c.id)).orderBy(asc(grades.number)),
    db.select().from(modules).where(eq(modules.courseId, c.id)).orderBy(asc(modules.position)),
    db
      .select({ id: lessons.id, moduleId: lessons.moduleId, key: lessons.key, title: lessons.title, contentMd: lessons.contentMd, minutes: lessons.estimatedMinutes })
      .from(lessons)
      .innerJoin(modules, eq(modules.id, lessons.moduleId))
      .where(eq(modules.courseId, c.id))
      .orderBy(asc(lessons.position)),
    db.select().from(assessments).where(eq(assessments.courseId, c.id)),
    db
      .select({
        action: courseReviewEvents.action,
        from: courseReviewEvents.fromStatus,
        to: courseReviewEvents.toStatus,
        note: courseReviewEvents.note,
        at: courseReviewEvents.createdAt,
        actorAlias: profiles.alias,
        actorUserId: courseReviewEvents.actorUserId,
      })
      .from(courseReviewEvents)
      .leftJoin(profiles, eq(profiles.userId, courseReviewEvents.actorUserId))
      .where(eq(courseReviewEvents.courseId, c.id))
      .orderBy(desc(courseReviewEvents.createdAt), desc(courseReviewEvents.id))
      .limit(100),
    courseChecks(c.id),
    lastSubmitter(c.id),
    getUserRoles(user.id),
  ])

  // Preguntas de cada evaluación, en orden, con su respuesta (los editores sí pueden verla).
  const links = assessRows.length
    ? await db
        .select({
          assessmentId: assessmentQuestions.assessmentId,
          id: questions.id,
          publicId: questions.publicId,
          key: questions.key,
          type: questions.type,
          difficulty: questions.difficulty,
          stemMd: questions.stemMd,
          explanationMd: questions.explanationMd,
          hintMd: questions.hintMd,
          widget: questions.widget,
        })
        .from(assessmentQuestions)
        .innerJoin(questions, eq(questions.id, assessmentQuestions.questionId))
        .where(and(inArray(assessmentQuestions.assessmentId, assessRows.map((a) => a.id)), eq(questions.status, 'published')))
        .orderBy(asc(assessmentQuestions.position))
    : []
  const qIds = [...new Set(links.map((l) => l.id))]
  const [answers, reports, numerics] = await Promise.all([
    answerSummaries(qIds),
    qIds.length
      ? db.select({ questionId: questionReports.questionId }).from(questionReports).where(and(inArray(questionReports.questionId, qIds), eq(questionReports.status, 'open')))
      : Promise.resolve([] as { questionId: number }[]),
    qIds.length
      ? db.select({ questionId: questionNumericAnswers.questionId, value: questionNumericAnswers.value }).from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, qIds))
      : Promise.resolve([] as { questionId: number; value: string }[]),
  ])
  const numericValue = new Map(numerics.map((n) => [n.questionId, Number(n.value)]))
  const questionsOf = (assessmentId: number) =>
    links
      .filter((l) => l.assessmentId === assessmentId)
      .map((q) => ({
        id: q.publicId,
        key: q.key.slice(c.slug.length + 1),
        type: q.type,
        difficulty: q.difficulty,
        stemHtml: renderMd(q.stemMd),
        explanationHtml: renderMd(q.explanationMd),
        hintHtml: q.hintMd ? renderMd(q.hintMd) : null,
        widget: q.widget ?? null,
        answer: answers.get(q.id) ?? [],
        correctValue: numericValue.get(q.id) ?? null,
        openReports: reports.filter((r) => r.questionId === q.id).length,
      }))
  const assessmentFor = (pred: (a: (typeof assessRows)[number]) => boolean) => {
    const a = assessRows.find(pred)
    return a ? { title: a.title, passingScorePct: a.passingScorePct, questions: questionsOf(a.id) } : null
  }

  const isAdmin = roles.includes('admin')
  const status = c.status as CourseStatus
  return {
    course: {
      slug: c.slug,
      title: c.title,
      summary: c.summary,
      descriptionHtml: renderMd(c.descriptionMd),
      status,
      version: c.version,
      author: c.author,
      license: c.license,
      reviewedAt: c.reviewedAt,
      updatedAt: c.updatedAt,
      area: course.areaName,
      areaColor: course.areaColor,
      grades: gradeRows.map((g) => g.number),
    },
    checks,
    actions: actionsFor(status).map((a) => ({
      action: a,
      ...COURSE_TRANSITIONS[a],
      blocker: a === 'approve' ? approvalBlocker(user.id, submitter, isAdmin) : null,
    })),
    modules: moduleRows.map((m) => ({
      key: m.key,
      title: m.title,
      lessons: lessonRows
        .filter((l) => l.moduleId === m.id)
        .map((l) => ({
          key: l.key,
          title: l.title,
          minutes: l.minutes,
          contentHtml: renderMd(l.contentMd),
          practice: assessmentFor((a) => a.type === 'practice' && a.lessonId === l.id),
        })),
      quiz: assessmentFor((a) => a.type === 'module_quiz' && a.moduleId === m.id),
    })),
    finalExam: assessmentFor((a) => a.type === 'final_exam'),
    history: history.map((h) => ({
      action: h.action,
      from: h.from,
      to: h.to,
      note: h.note,
      at: h.at,
      actor: h.actorUserId ? (h.actorAlias ?? 'Sin alias') : h.action === 'import' ? 'Importación de contenido' : 'Cuenta eliminada',
    })),
  }
})
