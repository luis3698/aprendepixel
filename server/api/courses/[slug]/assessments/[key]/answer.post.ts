import { and, eq, sql } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { assessmentAttempts, attemptAnswers } from '../../../../../database/schema'

/**
 * POST /api/courses/:slug/assessments/:key/answer — SOLO prácticas.
 * Califica una pregunta al instante y devuelve explicación + solución (se puede reintentar).
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(event, z.object({ questionId: z.string().length(26), response: z.unknown() }))
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const a = await getAssessmentByKey(course.id, getRouterParam(event, 'key') ?? '')
  if (a.type !== 'practice') throw createError({ statusCode: 400, statusMessage: 'Esta evaluación se entrega completa al final.' })

  const q = (await questionIdsByPublicId(a.id)).find((x) => x.publicId === body.questionId)
  if (!q) throw createError({ statusCode: 404, statusMessage: 'Pregunta no encontrada.' })
  const key = (await loadAnswerKeys([q.id])).get(q.id)!
  if (!parseResponse(key.type, body.response)) throw createError({ statusCode: 400, statusMessage: 'Respuesta incompleta.' })
  const correct = grade(key, body.response)

  const db = useDb()
  const now = new Date()
  const tryNumber = await db.transaction(async (tx) => {
    let [attempt] = await tx
      .select({ id: assessmentAttempts.id })
      .from(assessmentAttempts)
      .where(and(eq(assessmentAttempts.userId, user.id), eq(assessmentAttempts.assessmentId, a.id)))
      .for('update')
    if (!attempt) {
      const [res] = await tx
        .insert(assessmentAttempts)
        .values({ publicId: ulid(), userId: user.id, assessmentId: a.id, status: 'in_progress', startedAt: now, scoringVersion: SCORING_VERSION })
        .$returningId()
      attempt = { id: res!.id }
    }
    const [{ tries }] = (await tx
      .select({ tries: sql<number>`COUNT(*)` })
      .from(attemptAnswers)
      .where(and(eq(attemptAnswers.attemptId, attempt.id), eq(attemptAnswers.questionId, q.id)))) as [{ tries: number }]
    await tx.insert(attemptAnswers).values({
      attemptId: attempt.id,
      questionId: q.id,
      responseJson: body.response,
      isCorrect: correct,
      pointsAwarded: correct ? q.points : 0,
      tryNumber: Number(tries) + 1,
      answeredAt: now,
    })
    return Number(tries) + 1
  })
  await touchEnrollment(user.id, course.id)
  // Solo el primer error entra al repaso (los reintentos tras ver la explicación no cuentan).
  if (!correct && tryNumber === 1) await addMistakesToReview(user.id, [q.id])

  return { correct, explanationHtml: renderMd(key.explanationMd), solution: solutionFor(key), rewards: correct ? await syncRewards(user.id) : null }
})
