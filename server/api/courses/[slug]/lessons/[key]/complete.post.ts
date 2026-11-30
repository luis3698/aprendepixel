import { and, eq, inArray } from 'drizzle-orm'
import { assessmentAttempts, assessments, attemptAnswers, lessonProgress, lessons, modules } from '../../../../../database/schema'

/**
 * POST /api/courses/:slug/lessons/:key/complete
 * Regla (actividad significativa): si la lección tiene práctica, cada pregunta debe haberse respondido al menos una vez.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const key = getRouterParam(event, 'key') ?? ''
  const db = useDb()

  const [lesson] = await db
    .select({ id: lessons.id })
    .from(lessons)
    .innerJoin(modules, eq(modules.id, lessons.moduleId))
    .where(and(eq(modules.courseId, course.id), eq(lessons.key, key)))
  if (!lesson) throw createError({ statusCode: 404, statusMessage: 'Lección no encontrada.' })

  const [practice] = await db.select().from(assessments).where(and(eq(assessments.lessonId, lesson.id), eq(assessments.type, 'practice')))
  if (practice) {
    const qs = await questionIdsByPublicId(practice.id)
    const [attempt] = await db
      .select({ id: assessmentAttempts.id })
      .from(assessmentAttempts)
      .where(and(eq(assessmentAttempts.userId, user.id), eq(assessmentAttempts.assessmentId, practice.id)))
    const answered = attempt && qs.length
      ? new Set(
          (await db
            .select({ q: attemptAnswers.questionId })
            .from(attemptAnswers)
            .where(and(eq(attemptAnswers.attemptId, attempt.id), inArray(attemptAnswers.questionId, qs.map((q) => q.id))))).map((r) => r.q),
        )
      : new Set<number>()
    if (answered.size < qs.length) {
      throw createError({ statusCode: 409, statusMessage: `Responde las ${qs.length} preguntas de práctica para completar la lección.` })
    }
  }

  const now = new Date()
  await db
    .insert(lessonProgress)
    .values({ userId: user.id, lessonId: lesson.id, status: 'completed', startedAt: now, completedAt: now })
    .onDuplicateKeyUpdate({ set: { status: 'completed', completedAt: now } })
  await touchEnrollment(user.id, course.id, lesson.id)
  const completion = await recomputeCourseCompletion(user.id, course.id)
  return { ...completion, rewards: await syncRewards(user.id) }
})
