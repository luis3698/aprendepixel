import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { forumThreads } from '../../../../database/schema'

/**
 * PATCH /api/forum/thread/:id — marcar como resuelta (autor o equipo) y ocultar o mostrar.
 * El autor puede ocultar su propia pregunta; editores y administración pueden ocultar o mostrar cualquiera.
 */
export default defineEventHandler(async (event) => {
  const { user, isModerator, isStaff } = await forumViewer(event)
  const { thread } = await getThread(event, getRouterParam(event, 'id') ?? '')
  const data = await readValidated(event, z.object({ resolved: z.boolean().optional(), status: z.enum(['visible', 'hidden']).optional() }))
  const mine = thread.userId === user.id
  const set: Partial<typeof forumThreads.$inferInsert> = {}
  if (data.resolved !== undefined) {
    if (!mine && !isStaff) throw createError({ statusCode: 403, message: 'Solo quien preguntó o un docente puede marcarla como resuelta.' })
    set.resolved = data.resolved
  }
  if (data.status) {
    if (!isModerator && !(mine && data.status === 'hidden')) throw createError({ statusCode: 403, message: 'No puedes cambiar la visibilidad de esta pregunta.' })
    set.status = data.status
    if (data.status === 'visible') set.reports = 0
    if (isModerator && !mine) await audit(event, `forum.thread.${data.status === 'hidden' ? 'hide' : 'show'}`, 'forum_thread', thread.publicId, `Pregunta «${thread.title.slice(0, 80)}»`)
  }
  if (Object.keys(set).length) await useDb().update(forumThreads).set(set).where(eq(forumThreads.id, thread.id))
  return { ok: true }
})
