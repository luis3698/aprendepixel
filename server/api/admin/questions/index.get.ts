import { sql, type SQL } from 'drizzle-orm'
import { z } from 'zod'

const query = z.object({
  q: z.string().trim().max(80).optional(),
  area: z.string().max(30).optional(),
  type: z.enum(['single_choice', 'multi_choice', 'true_false', 'matching', 'ordering', 'numeric', 'short_text']).optional(),
  difficulty: z.coerce.number().int().min(1).max(5).optional(),
  course: z.string().max(120).optional(),
  sort: z.enum(['recent', 'hardest', 'most_answered']).default('recent'),
  page: z.coerce.number().int().min(1).max(500).default(1),
})

/**
 * GET /api/admin/questions — banco de preguntas: buscar y filtrar todas las preguntas, con su uso y estadísticas
 * (veces respondida y porcentaje de acierto en lecciones, retos, pruebas y práctica adaptativa).
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const f = query.parse(getQuery(event))
  const conds: SQL[] = [sql`q.status <> 'retired'`]
  if (f.q) {
    const like = `%${f.q.replace(/[\\%_]/g, '\\$&')}%`
    conds.push(sql`(q.stem_md LIKE ${like} OR q.\`key\` LIKE ${like})`)
  }
  if (f.type) conds.push(sql`q.type = ${f.type}`)
  if (f.difficulty) conds.push(sql`q.difficulty = ${f.difficulty}`)
  if (f.area) conds.push(sql`ar.code = ${f.area}`)
  if (f.course) conds.push(sql`EXISTS (SELECT 1 FROM assessment_questions aq2 JOIN assessments a2 ON a2.id = aq2.assessment_id JOIN courses c2 ON c2.id = a2.course_id WHERE aq2.question_id = q.id AND c2.slug = ${f.course})`)
  const order = { recent: sql`q.id DESC`, hardest: sql`(answered >= 5) DESC, correct_pct ASC, q.id DESC`, most_answered: sql`answered DESC, q.id DESC` }[f.sort]

  const items = await rows<{ id: string; key: string; type: string; difficulty: number; stem: string; area: string | null; competency: string | null; uses: number; answered: number; correct_pct: number | null }>(sql`
    SELECT q.public_id AS id, q.\`key\`, q.type, q.difficulty, LEFT(q.stem_md, 240) AS stem, ar.name_teen AS area, comp.name AS competency,
           (SELECT COUNT(*) FROM assessment_questions aq WHERE aq.question_id = q.id) AS uses,
           (SELECT COUNT(*) FROM attempt_answers aa WHERE aa.question_id = q.id) + (SELECT COUNT(*) FROM adaptive_answers ad WHERE ad.question_id = q.id) AS answered,
           ROUND(100 * ((SELECT COALESCE(SUM(aa.is_correct), 0) FROM attempt_answers aa WHERE aa.question_id = q.id) + (SELECT COALESCE(SUM(ad.is_correct), 0) FROM adaptive_answers ad WHERE ad.question_id = q.id))
             / NULLIF((SELECT COUNT(*) FROM attempt_answers aa WHERE aa.question_id = q.id) + (SELECT COUNT(*) FROM adaptive_answers ad WHERE ad.question_id = q.id), 0)) AS correct_pct
    FROM questions q
    LEFT JOIN competencies comp ON comp.id = q.competency_id
    LEFT JOIN subject_areas ar ON ar.id = comp.area_id
    WHERE ${sql.join(conds, sql` AND `)}
    ORDER BY ${order}
    LIMIT 31 OFFSET ${(f.page - 1) * 30}`)

  const [[totals], areas, tests] = await Promise.all([
    rows<{ n: number }>(sql`SELECT COUNT(*) AS n FROM questions q LEFT JOIN competencies comp ON comp.id = q.competency_id LEFT JOIN subject_areas ar ON ar.id = comp.area_id WHERE ${sql.join(conds, sql` AND `)}`),
    rows<{ code: string; name: string }>(sql`SELECT code, name_teen AS name FROM subject_areas ORDER BY id`),
    rows<{ key: string; title: string; type: string }>(sql`SELECT \`key\`, title, type FROM assessments WHERE course_id IS NULL AND type IN ('diagnostic', 'mock_exam') ORDER BY title`),
  ])
  return {
    total: Number(totals?.n ?? 0),
    page: f.page,
    hasMore: items.length > 30,
    items: items.slice(0, 30).map((i) => ({ ...i, uses: Number(i.uses), answered: Number(i.answered), correct_pct: i.correct_pct === null ? null : Number(i.correct_pct) })),
    areas,
    tests,
  }
})
