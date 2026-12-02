import { sql } from 'drizzle-orm'

/** GET /api/admin/announcements — todos los anuncios (vigentes, programados y vencidos). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const items = await rows<{ id: string; title: string; body: string; link: string | null; image: string | null; tone: string; audience: string; school_id: number | null; school_name: string | null; starts_at: string; ends_at: string | null; active: number }>(sql`
    SELECT a.public_id AS id, a.title, a.body, a.link, a.image_id AS image, a.tone, a.audience, a.school_id, s.name AS school_name, a.starts_at, a.ends_at, a.active
    FROM announcements a LEFT JOIN schools s ON s.id = a.school_id
    ORDER BY a.starts_at DESC LIMIT 100`)
  return { items: items.map((i) => ({ ...i, active: !!Number(i.active) })) }
})
