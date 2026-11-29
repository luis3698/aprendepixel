import { and, count, eq } from 'drizzle-orm'
import { z } from 'zod'
import { QUESTION_REPORT_REASONS, questionReports, questions } from '../../../database/schema'

/**
 * POST /api/questions/:id/report — reporta un posible error en una pregunta publicada.
 * Si la misma persona ya tiene un reporte abierto de esa pregunta, se actualiza en vez de duplicarlo.
 */
const MAX_OPEN_REPORTS = 20

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const publicId = getRouterParam(event, 'id') ?? ''
  const { reason, comment } = await readValidated(
    event,
    z.object({
      reason: z.enum(QUESTION_REPORT_REASONS),
      comment: z.string().trim().max(500).optional().transform((v) => v || null),
    }),
  )
  await assertUserRateLimit('question_report', user.id)
  const db = useDb()

  const [question] = await db
    .select({ id: questions.id })
    .from(questions)
    .where(and(eq(questions.publicId, publicId), eq(questions.status, 'published')))
  if (!question) throw createError({ statusCode: 404, statusMessage: 'No encontramos esa pregunta.' })

  const [existing] = await db
    .select({ id: questionReports.id })
    .from(questionReports)
    .where(and(eq(questionReports.questionId, question.id), eq(questionReports.reporterUserId, user.id), eq(questionReports.status, 'open')))
  if (!existing) {
    // Tope de reportes abiertos por persona: evita llenar la cola aunque se repartan en el tiempo.
    const [open] = await db.select({ n: count() }).from(questionReports).where(and(eq(questionReports.reporterUserId, user.id), eq(questionReports.status, 'open')))
    if ((open?.n ?? 0) >= MAX_OPEN_REPORTS) {
      throw createError({ statusCode: 429, statusMessage: 'Ya tienes muchos reportes pendientes. Espera a que los revisemos.' })
    }
  }
  if (existing) await db.update(questionReports).set({ reason, comment }).where(eq(questionReports.id, existing.id))
  else await db.insert(questionReports).values({ questionId: question.id, reporterUserId: user.id, reason, comment })
  return { ok: true }
})
