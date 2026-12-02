import { sql } from 'drizzle-orm'

/**
 * GET /api/announcements — anuncios vigentes para quien visita (todos, su rol o su colegio).
 * Sin sesión solo se ven los anuncios para todos.
 */
export default defineEventHandler(async (event) => {
  const user = await getSessionUser(event).catch(() => null)
  const roles = user ? await getUserRoles(user.id) : []
  const viewer = user ? await viewerForUser(user.id) : null
  const schoolIds = viewer?.schoolIds ?? []
  const audience = [sql`a.audience = 'all'`]
  for (const r of ['student', 'teacher', 'guardian'] as const) if (roles.includes(r)) audience.push(sql`a.audience = ${r}`)
  if (schoolIds.length) audience.push(sql`(a.audience = 'school' AND a.school_id IN (${sql.join(schoolIds.map((s) => sql`${s}`), sql`, `)}))`)
  const items = await rows<{ id: string; title: string; body: string; link: string | null; image: string | null; tone: string }>(sql`
    SELECT a.public_id AS id, a.title, a.body, a.link, a.image_id AS image, a.tone FROM announcements a
    WHERE a.active = 1 AND a.starts_at <= NOW(3) AND (a.ends_at IS NULL OR a.ends_at > NOW(3))
      AND (${sql.join(audience, sql` OR `)})
    ORDER BY a.starts_at DESC LIMIT 3`)
  setHeader(event, 'Cache-Control', 'no-store')
  return { items }
})
