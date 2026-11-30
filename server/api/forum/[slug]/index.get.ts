import { sql } from 'drizzle-orm'

/**
 * GET /api/forum/:slug?page=1&filter=all|open|mine — preguntas del foro del curso.
 * Solo se muestran alias y avatar (nunca correos). Los hilos ocultos solo los ven su autor y quienes moderan.
 */
export default defineEventHandler(async (event) => {
  const { user, isModerator, isStaff } = await forumViewer(event)
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const q = getQuery(event)
  const page = Math.max(1, Math.min(100, Number(q.page) || 1))
  const filter = q.filter === 'open' ? sql`AND t.resolved = 0` : q.filter === 'mine' ? sql`AND t.user_id = ${user.id}` : sql``
  const visibility = isModerator ? sql`` : sql`AND (t.status = 'visible' OR t.user_id = ${user.id})`
  const threads = await rows<{ id: string; title: string; body: string; resolved: number; replies: number; status: string; created_at: string; last_activity_at: string; alias: string | null; avatar: string | null; mine: number; reports: number }>(sql`
    SELECT t.public_id AS id, t.title, LEFT(t.body, 220) AS body, t.resolved, t.replies, t.status, t.created_at, t.last_activity_at,
           p.alias, av.code AS avatar, t.user_id = ${user.id} AS mine, t.reports
    FROM forum_threads t
    LEFT JOIN profiles p ON p.user_id = t.user_id
    LEFT JOIN avatars av ON av.id = p.avatar_id
    WHERE t.course_id = ${course.id} ${visibility} ${filter}
    ORDER BY t.last_activity_at DESC
    LIMIT 21 OFFSET ${(page - 1) * 20}`)
  return {
    course: { slug: course.slug, title: course.title },
    canModerate: isModerator,
    isStaff,
    page,
    hasMore: threads.length > 20,
    threads: threads.slice(0, 20).map((t) => ({ ...t, resolved: !!Number(t.resolved), mine: !!Number(t.mine), replies: Number(t.replies), reports: isModerator ? Number(t.reports) : undefined })),
  }
})
