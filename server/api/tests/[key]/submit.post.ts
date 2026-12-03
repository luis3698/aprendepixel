import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { assessmentAttempts, attemptAnswers } from '../../../database/schema'

/** Margen para la latencia de red al entregar justo al vencer el tiempo. */
const GRACE_MS = 30_000

/**
 * POST /api/tests/:key/submit — califica en el servidor un diagnóstico o simulacro.
 * Si se entrega fuera de tiempo, se califica igual (es práctica) pero queda marcado.
 * No otorga puntos; los errores entran al repaso.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(
    event,
    z.object({
      attemptId: z.string().length(26),
      answers: z.record(z.string().length(26), z.unknown()),
      /** Opcional: tiempo aproximado (ms) y cambios de respuesta por pregunta, para el análisis del simulacro. */
      meta: z.record(z.string().length(26), z.object({ ms: z.number().int().min(0).max(16_200_000), changes: z.number().int().min(0).max(500) })).optional(),
    }),
  )
  const t = await getStandaloneTest(getRouterParam(event, 'key') ?? '', event)
  const db = useDb()

  const [attempt] = await db
    .select()
    .from(assessmentAttempts)
    .where(and(eq(assessmentAttempts.publicId, body.attemptId), eq(assessmentAttempts.userId, user.id), eq(assessmentAttempts.assessmentId, t.id)))
  if (!attempt) throw createError({ statusCode: 404, message: 'Intento no encontrado.' })
  if (attempt.status === 'submitted') throw createError({ statusCode: 409, message: 'Este intento ya fue entregado.' })

  const qs = await questionIdsByPublicId(t.id)
  const keys = await loadAnswerKeys(qs.map((q) => q.id))
  const now = new Date()
  const graded = qs.map((q) => {
    const key = keys.get(q.id)!
    const response = body.answers[q.publicId] ?? null
    const correct = response !== null && grade(key, response)
    return { q, key, response, correct, points: correct ? q.points : 0 }
  })
  const score = graded.reduce((s, r) => s + r.points, 0)
  const maxScore = qs.reduce((s, q) => s + q.points, 0)
  const elapsedMs = now.getTime() - attempt.startedAt.getTime()
  const overTime = !!t.timeLimitSeconds && elapsedMs > t.timeLimitSeconds * 1000 + GRACE_MS

  await db.transaction(async (tx) => {
    await tx
      .update(assessmentAttempts)
      .set({ status: 'submitted', submittedAt: now, score, maxScore, passed: null })
      .where(eq(assessmentAttempts.id, attempt.id))
    const answered = graded.filter((r) => r.response !== null)
    if (answered.length) {
      await tx.insert(attemptAnswers).values(
        answered.map((r) => {
          const m = body.meta?.[r.q.publicId]
          return { attemptId: attempt.id, questionId: r.q.id, responseJson: r.response, isCorrect: r.correct, pointsAwarded: r.points, timeMs: m?.ms ?? null, answerChanges: m?.changes ?? null, answeredAt: now }
        }),
      )
    }
  })
  await addMistakesToReview(user.id, graded.filter((r) => r.response !== null && !r.correct).map((r) => r.q.id))
  const rewards = await syncRewards(user.id) // cuenta como día de estudio (racha); no hay reglas de puntos para estas pruebas

  return {
    ...(await summarizeAttempt(attempt.id, t.type as 'diagnostic' | 'mock_exam', user.id)),
    overTime,
    rewards,
    results: graded.map((r) => ({
      id: r.q.publicId,
      correct: r.correct,
      answered: r.response !== null,
      explanationHtml: renderMd(r.key.explanationMd),
      solution: solutionFor(r.key),
    })),
  }
})
