import { sql } from 'drizzle-orm'

/** GET /api/forum/thread/:id — una pregunta con sus respuestas. */
export default defineEventHandler(async (event) => {
  const { user, isModerator, isStaff } = await forumViewer(event)
  const { thread, course } = await getThread(event, getRouterParam(event, 'id') ?? '')
  if (thread.status === 'hidden' && !isModerator && thread.userId !== user.id) throw createError({ statusCode: 404, message: 'Pregunta no encontrada.' })
  const [author] = await rows<{ alias: string | null; avatar: string | null }>(sql`
    SELECT p.alias, av.code AS avatar FROM profiles p LEFT JOIN avatars av ON av.id = p.avatar_id WHERE p.user_id = ${thread.userId}`)
  const visibility = isModerator ? sql`` : sql`AND (fp.status = 'visible' OR fp.user_id = ${user.id})`
  const posts = await rows<{ id: string; body: string; by_staff: number; status: string; created_at: string; alias: string | null; avatar: string | null; mine: number; reports: number }>(sql`
    SELECT fp.public_id AS id, fp.body, fp.by_staff, fp.status, fp.created_at, p.alias, av.code AS avatar, fp.user_id = ${user.id} AS mine, fp.reports
    FROM forum_posts fp
    LEFT JOIN profiles p ON p.user_id = fp.user_id
    LEFT JOIN avatars av ON av.id = p.avatar_id
    WHERE fp.thread_id = ${thread.id} ${visibility}
    ORDER BY fp.created_at`)
  return {
    course: { slug: course.slug, title: course.title },
    canModerate: isModerator,
    isStaff,
    thread: {
      id: thread.publicId,
      title: thread.title,
      body: thread.body,
      resolved: thread.resolved,
      status: thread.status,
      createdAt: thread.createdAt,
      alias: author?.alias ?? 'Estudiante',
      avatar: author?.avatar ?? null,
      mine: thread.userId === user.id,
      reports: isModerator ? thread.reports : undefined,
    },
    posts: posts.map((p) => ({ ...p, by_staff: !!Number(p.by_staff), mine: !!Number(p.mine), reports: isModerator ? Number(p.reports) : undefined })),
  }
})
