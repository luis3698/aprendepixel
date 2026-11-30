import { eq, sql } from 'drizzle-orm'
import { questions } from '../../../database/schema'
import { exportQuestionById } from '../../../content/exporter'

/** GET /api/admin/questions/:id — una pregunta completa (con respuesta y explicación), dónde se usa y sus estadísticas. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const db = useDb()
  const [q] = await db.select({ id: questions.id, key: questions.key }).from(questions).where(eq(questions.publicId, getRouterParam(event, 'id') ?? ''))
  if (!q) throw createError({ statusCode: 404, message: 'Pregunta no encontrada.' })
  const data = await exportQuestionById(db, q.id)
  const usage = await rows<{ type: string; title: string; course: string | null; course_slug: string | null; test_key: string | null }>(sql`
    SELECT a.type, a.title, c.title AS course, c.slug AS course_slug, IF(a.course_id IS NULL, a.\`key\`, NULL) AS test_key
    FROM assessment_questions aq
    JOIN assessments a ON a.id = aq.assessment_id
    LEFT JOIN courses c ON c.id = a.course_id
    WHERE aq.question_id = ${q.id}`)
  // Qué respuestas equivocadas son más comunes (para mejorar la pregunta o la explicación).
  const [stats] = await rows<{ answered: number; correct: number }>(sql`
    SELECT (SELECT COUNT(*) FROM attempt_answers WHERE question_id = ${q.id}) + (SELECT COUNT(*) FROM adaptive_answers WHERE question_id = ${q.id}) AS answered,
           (SELECT COALESCE(SUM(is_correct), 0) FROM attempt_answers WHERE question_id = ${q.id}) + (SELECT COALESCE(SUM(is_correct), 0) FROM adaptive_answers WHERE question_id = ${q.id}) AS correct`)
  const d = data as { stem?: string; explanation?: string; hint?: string } | null
  return {
    key: q.key,
    data,
    html: d ? { stem: renderMd(d.stem ?? ''), explanation: renderMd(d.explanation ?? ''), hint: d.hint ? renderMd(d.hint) : null } : null,
    usage,
    stats: { answered: Number(stats?.answered ?? 0), correct: Number(stats?.correct ?? 0) },
  }
})
