import { eq, sql } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { forumPosts, forumThreads } from '../../../../database/schema'

/** POST /api/forum/thread/:id/posts — responde una pregunta. Avisa al autor por notificación push. */
export default defineEventHandler(async (event) => {
  const { user, isStaff } = await forumViewer(event)
  const { thread, course } = await getThread(event, getRouterParam(event, 'id') ?? '')
  if (thread.status === 'hidden') throw createError({ statusCode: 400, message: 'Esta pregunta está oculta y no recibe respuestas.' })
  const { body } = await readValidated(event, z.object({ body: z.string().trim().min(2, 'Escribe tu respuesta.').max(3000) }))
  assertClean(body)
  await assertForumRate(user.id, 'post')
  const publicId = ulid()
  const db = useDb()
  await db.insert(forumPosts).values({ publicId, threadId: thread.id, userId: user.id, body, byStaff: isStaff })
  await db.update(forumThreads).set({ replies: sql`${forumThreads.replies} + 1`, lastActivityAt: new Date() }).where(eq(forumThreads.id, thread.id))
  if (thread.userId !== user.id) {
    notifyInBackground([thread.userId], {
      title: isStaff ? 'Un docente respondió tu pregunta' : 'Respondieron tu pregunta',
      body: `«${thread.title.slice(0, 80)}» en ${course.title}`,
      link: `/cursos/${course.slug}/foro/${thread.publicId}`,
    })
  }
  return { id: publicId }
})
