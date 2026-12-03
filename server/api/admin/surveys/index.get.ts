import { sql } from 'drizzle-orm'

/** GET /api/admin/surveys — encuestas con cuántas personas respondieron u omitieron. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const items = await rows<{ id: string; title: string; audience: string; is_active: number; ends_at: Date | null; created_at: Date; answered: number; skipped: number }>(sql`
    SELECT s.public_id AS id, s.title, s.audience, s.is_active, s.ends_at, s.created_at,
      (SELECT COUNT(*) FROM survey_responses r WHERE r.survey_id = s.id AND r.skipped = 0) AS answered,
      (SELECT COUNT(*) FROM survey_responses r WHERE r.survey_id = s.id AND r.skipped = 1) AS skipped
    FROM surveys s ORDER BY s.created_at DESC`)
  return { items: items.map((i) => ({ ...i, is_active: !!Number(i.is_active), answered: Number(i.answered), skipped: Number(i.skipped) })) }
})
