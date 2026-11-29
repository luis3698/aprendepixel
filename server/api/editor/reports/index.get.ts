import { count, desc, eq } from 'drizzle-orm'
import { z } from 'zod'
import { profiles, questionReports, questions } from '../../../database/schema'

/**
 * GET /api/editor/reports?status=open — cola de reportes para editores y administradores.
 * Agrupa por pregunta: muestra la pregunta, su explicación y los reportes recibidos.
 * Nunca expone el correo de quien reporta (solo su alias).
 */
export default defineEventHandler(async (event) => {
  await requireAnyRole(event, ['editor', 'admin'])
  const { status } = z.object({ status: z.enum(['open', 'resolved', 'dismissed']).default('open') }).parse(getQuery(event))
  const db = useDb()

  const rows = await db
    .select({
      id: questionReports.id,
      reason: questionReports.reason,
      comment: questionReports.comment,
      status: questionReports.status,
      resolutionNote: questionReports.resolutionNote,
      createdAt: questionReports.createdAt,
      resolvedAt: questionReports.resolvedAt,
      reporterAlias: profiles.alias,
      questionId: questions.id,
      questionPublicId: questions.publicId,
      questionKey: questions.key,
      questionType: questions.type,
      stemMd: questions.stemMd,
      explanationMd: questions.explanationMd,
    })
    .from(questionReports)
    .innerJoin(questions, eq(questions.id, questionReports.questionId))
    .leftJoin(profiles, eq(profiles.userId, questionReports.reporterUserId))
    .where(eq(questionReports.status, status))
    .orderBy(desc(questionReports.createdAt))
    .limit(200)

  const [openTotal] = await db.select({ n: count() }).from(questionReports).where(eq(questionReports.status, 'open'))

  const answers = await answerSummaries([...new Set(rows.map((r) => r.questionId))])

  // Agrupa los reportes por pregunta.
  const groups = new Map<number, { question: { id: string; key: string; type: string; stemHtml: string; explanationHtml: string; answer: string[] }; reports: unknown[] }>()
  for (const r of rows) {
    let g = groups.get(r.questionId)
    if (!g) {
      g = {
        question: { id: r.questionPublicId, key: r.questionKey, type: r.questionType, stemHtml: renderMd(r.stemMd), explanationHtml: renderMd(r.explanationMd), answer: answers.get(r.questionId) ?? [] },
        reports: [],
      }
      groups.set(r.questionId, g)
    }
    g.reports.push({
      id: r.id,
      reason: r.reason,
      comment: r.comment,
      status: r.status,
      resolutionNote: r.resolutionNote,
      createdAt: r.createdAt,
      resolvedAt: r.resolvedAt,
      reporterAlias: r.reporterAlias ?? 'Cuenta eliminada',
    })
  }
  return { openTotal: openTotal?.n ?? 0, items: [...groups.values()] }
})
