import { sql } from 'drizzle-orm'
import { z } from 'zod'

/** GET /api/admin/students?q=&department=&municipality=&school=&grade=&page= — listado de estudiantes con sus métricas. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const query = getQuery(event)
  const f = adminFilterSchema.parse(query)
  const { q, page, order } = z
    .object({
      q: z.string().trim().max(80).optional(),
      page: z.coerce.number().int().min(1).max(10_000).default(1),
      order: z.enum(['recent', 'points', 'lessons', 'alias']).default('recent'),
    })
    .parse(query)
  const PAGE = 50
  const search = q ? sql`WHERE (alias LIKE ${`%${q}%`} OR email LIKE ${`%${q}%`})` : sql``
  const orderBy = {
    recent: sql`last_activity IS NULL, last_activity DESC, created_at DESC`,
    points: sql`points DESC`,
    lessons: sql`lessons DESC`,
    alias: sql`alias`,
  }[order]
  const st = studentsCte(f)
  const [list, [count]] = await Promise.all([
    rows(sql`WITH ${st} SELECT * FROM st ${search} ORDER BY ${orderBy} LIMIT ${PAGE} OFFSET ${(page - 1) * PAGE}`),
    rows<{ n: number }>(sql`WITH ${st} SELECT COUNT(*) AS n FROM st ${search}`),
  ])
  return { page, pageSize: PAGE, total: Number(count?.n ?? 0), students: list }
})
