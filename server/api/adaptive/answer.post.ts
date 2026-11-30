import { and, eq, sql } from 'drizzle-orm'
import { z } from 'zod'
import { adaptiveAnswers, adaptiveSkills } from '../../database/schema'

/**
 * POST /api/adaptive/answer — califica en el servidor, actualiza el nivel del área y guarda la respuesta.
 * Si falla, la pregunta pasa al repaso. No otorga puntos (evita sumar puntos repitiendo preguntas).
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(event, z.object({ questionId: z.string().length(26), response: z.unknown() }))
  const q = await adaptiveQuestionArea(body.questionId, await viewerFor(event))
  if (!q) throw createError({ statusCode: 404, statusMessage: 'Esta pregunta no está en la práctica adaptativa.' })

  const key = (await loadAnswerKeys([q.id])).get(q.id)!
  if (!parseResponse(key.type, body.response)) throw createError({ statusCode: 400, statusMessage: 'Respuesta incompleta.' })
  const correct = grade(key, body.response)
  const now = new Date()

  const result = await useDb().transaction(async (tx) => {
    const [skill] = await tx
      .select()
      .from(adaptiveSkills)
      .where(and(eq(adaptiveSkills.userId, user.id), eq(adaptiveSkills.areaId, q.areaId)))
      .for('update')
    const before = skill ? Number(skill.rating) : ADAPTIVE_START
    const answered = skill?.answered ?? 0
    const after = updateRating(before, q.difficulty, correct, answered)
    if (skill) {
      await tx
        .update(adaptiveSkills)
        .set({ rating: after.toFixed(2), answered: sql`${adaptiveSkills.answered} + 1`, correct: sql`${adaptiveSkills.correct} + ${correct ? 1 : 0}` })
        .where(and(eq(adaptiveSkills.userId, user.id), eq(adaptiveSkills.areaId, q.areaId)))
    } else {
      await tx.insert(adaptiveSkills).values({ userId: user.id, areaId: q.areaId, rating: after.toFixed(2), answered: 1, correct: correct ? 1 : 0 })
    }
    await tx.insert(adaptiveAnswers).values({
      userId: user.id,
      questionId: q.id,
      areaId: q.areaId,
      difficulty: q.difficulty,
      isCorrect: correct,
      ratingBefore: before.toFixed(2),
      ratingAfter: after.toFixed(2),
      answeredAt: now,
    })
    return { before, after }
  })
  if (!correct) await addMistakesToReview(user.id, [q.id])

  return {
    correct,
    explanationHtml: renderMd(key.explanationMd),
    solution: solutionFor(key),
    adaptive: { rating: result.after, delta: Math.round((result.after - result.before) * 100) / 100, level: adaptiveLevel(result.after), pct: ratingPct(result.after) },
  }
})
