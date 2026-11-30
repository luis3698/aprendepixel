import { and, eq, sql } from 'drizzle-orm'
import { z } from 'zod'
import { forumPosts, forumReports, forumThreads } from '../../database/schema'

/**
 * POST /api/forum/report — reporta una pregunta o respuesta (una vez por persona).
 * Solo se puede reportar lo que la persona puede ver (curso visible y mensaje no oculto).
 * Con 3 reportes el mensaje se oculta solo hasta que alguien del equipo lo revise;
 * las respuestas del equipo (docentes, editores, administración) nunca se ocultan solas.
 */
export default defineEventHandler(async (event) => {
  const { user, isModerator } = await forumViewer(event)
  const { type, id } = await readValidated(event, z.object({ type: z.enum(['thread', 'post']), id: z.string().length(26) }))
  const db = useDb()

  let target: { id: number; userId: number; status: string; byStaff: boolean; threadPublicId: string } | undefined
  if (type === 'thread') {
    const [t] = await db.select({ id: forumThreads.id, userId: forumThreads.userId, status: forumThreads.status, publicId: forumThreads.publicId }).from(forumThreads).where(eq(forumThreads.publicId, id))
    if (t) target = { id: t.id, userId: t.userId, status: t.status, byStaff: false, threadPublicId: t.publicId }
  } else {
    const [p] = await db
      .select({ id: forumPosts.id, userId: forumPosts.userId, status: forumPosts.status, byStaff: forumPosts.byStaff, threadPublicId: forumThreads.publicId })
      .from(forumPosts)
      .innerJoin(forumThreads, eq(forumThreads.id, forumPosts.threadId))
      .where(eq(forumPosts.publicId, id))
    if (p) target = p
  }
  if (!target) throw createError({ statusCode: 404, message: 'Mensaje no encontrado.' })
  // Comprueba que la persona puede ver el curso del mensaje (404 si no).
  await getThread(event, target.threadPublicId)
  if (target.status === 'hidden' && !isModerator) throw createError({ statusCode: 404, message: 'Mensaje no encontrado.' })
  if (target.userId === user.id) throw createError({ statusCode: 400, message: 'No puedes reportar tu propio mensaje.' })

  const [already] = await db
    .select({ n: sql<number>`1` })
    .from(forumReports)
    .where(and(eq(forumReports.userId, user.id), eq(forumReports.targetType, type), eq(forumReports.targetId, target.id)))
  if (already) return { ok: true }
  await db.insert(forumReports).values({ userId: user.id, targetType: type, targetId: target.id })
  const table = type === 'thread' ? forumThreads : forumPosts
  await db
    .update(table)
    .set(
      target.byStaff
        ? { reports: sql`${table.reports} + 1` }
        : { reports: sql`${table.reports} + 1`, status: sql`IF(${table.reports} + 1 >= ${AUTO_HIDE_REPORTS}, 'hidden', ${table.status})` },
    )
    .where(eq(table.id, target.id))
  return { ok: true }
})
