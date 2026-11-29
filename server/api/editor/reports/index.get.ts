import { asc, count, desc, eq, inArray } from 'drizzle-orm'
import { z } from 'zod'
import { profiles, questionNumericAnswers, questionOptions, questionReports, questions, questionTextAnswers } from '../../../database/schema'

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

/** Respuesta correcta en texto legible para que el editor pueda verificar el reporte. */
async function answerSummaries(ids: number[]) {
  const out = new Map<number, string[]>()
  if (!ids.length) return out
  const db = useDb()
  const [opts, nums, texts] = await Promise.all([
    db.select().from(questionOptions).where(inArray(questionOptions.questionId, ids)).orderBy(asc(questionOptions.questionId), asc(questionOptions.position)),
    db.select().from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, ids)),
    db.select().from(questionTextAnswers).where(inArray(questionTextAnswers.questionId, ids)),
  ])
  const add = (id: number, line: string) => out.set(id, [...(out.get(id) ?? []), line])
  for (const o of opts) {
    if (o.matchKey) add(o.questionId, `${o.labelMd} → ${o.matchKey}`)
    else if (o.correctPosition != null) add(o.questionId, `${o.correctPosition}. ${o.labelMd}`)
    else add(o.questionId, `${o.isCorrect ? '✔' : '✘'} ${o.labelMd}`)
  }
  for (const n of nums) add(n.questionId, `= ${Number(n.value)}${Number(n.tolerance) ? ` (± ${Number(n.tolerance)})` : ''}`)
  for (const t of texts) add(t.questionId, `Aceptada: ${t.acceptedText}`)
  // El ordenamiento se muestra en el orden correcto.
  for (const [id, lines] of out) if (/^\d+\. /.test(lines[0] ?? '')) out.set(id, [...lines].sort((a, b) => parseInt(a) - parseInt(b)))
  return out
}
