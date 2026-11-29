import { and, eq, isNull, sql } from 'drizzle-orm'
import { z } from 'zod'
import { questions, reviewItems } from '../../database/schema'

/** POST /api/review/answer — responde una pregunta del repaso y la reprograma (Leitner). No otorga puntos. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(event, z.object({ questionId: z.string().length(26), response: z.unknown() }))
  const db = useDb()
  const today = colombiaDate()

  const [row] = await db
    .select({ questionId: reviewItems.questionId, box: reviewItems.box, dueDate: reviewItems.dueDate })
    .from(reviewItems)
    .innerJoin(questions, eq(questions.id, reviewItems.questionId))
    .where(and(eq(reviewItems.userId, user.id), eq(questions.publicId, body.questionId), isNull(reviewItems.masteredAt)))
  if (!row) throw createError({ statusCode: 404, statusMessage: 'Esta pregunta no está en tu repaso.' })
  if (String(row.dueDate).slice(0, 10) > today) throw createError({ statusCode: 409, statusMessage: 'Esta pregunta aún no toca repasarla.' })

  const key = (await loadAnswerKeys([row.questionId])).get(row.questionId)!
  if (!parseResponse(key.type, body.response)) throw createError({ statusCode: 400, statusMessage: 'Respuesta incompleta.' })
  const correct = grade(key, body.response)
  const next = scheduleAfterReview(row.box, correct, today)
  const now = new Date()

  await db
    .update(reviewItems)
    .set({
      box: next.box,
      dueDate: next.dueDate,
      lastReviewedAt: now,
      masteredAt: next.mastered ? now : null,
      ...(correct ? { timesCorrect: sql`${reviewItems.timesCorrect} + 1` } : { timesWrong: sql`${reviewItems.timesWrong} + 1` }),
    })
    .where(and(eq(reviewItems.userId, user.id), eq(reviewItems.questionId, row.questionId)))

  return { correct, explanationHtml: renderMd(key.explanationMd), solution: solutionFor(key), next }
})
