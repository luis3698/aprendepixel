import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { forumPosts, forumThreads } from '../../../database/schema'

/** PATCH /api/forum/posts/:id — ocultar o mostrar una respuesta (el autor solo puede ocultar la suya). */
export default defineEventHandler(async (event) => {
  const { user, isModerator } = await forumViewer(event)
  const [p] = await useDb().select().from(forumPosts).where(eq(forumPosts.publicId, getRouterParam(event, 'id') ?? ''))
  if (!p) throw createError({ statusCode: 404, message: 'Respuesta no encontrada.' })
  const [t] = await useDb().select({ publicId: forumThreads.publicId }).from(forumThreads).where(eq(forumThreads.id, p.threadId))
  await getThread(event, t?.publicId ?? '')
  const { status } = await readValidated(event, z.object({ status: z.enum(['visible', 'hidden']) }))
  const mine = p.userId === user.id
  if (!isModerator && !(mine && status === 'hidden')) throw createError({ statusCode: 403, message: 'No puedes cambiar la visibilidad de esta respuesta.' })
  await useDb()
    .update(forumPosts)
    .set({ status, ...(status === 'visible' ? { reports: 0 } : {}) })
    .where(eq(forumPosts.id, p.id))
  if (isModerator && !mine) await audit(event, `forum.post.${status === 'hidden' ? 'hide' : 'show'}`, 'forum_post', p.publicId, `Respuesta: «${p.body.slice(0, 80)}»`)
  return { ok: true }
})
