import { and, eq, sql } from 'drizzle-orm'
import { z } from 'zod'
import { forumPosts, forumReports, forumThreads } from '../../database/schema'

/** POST /api/forum/report — reporta una pregunta o respuesta (una vez por persona). Con 3 reportes se oculta sola. */
export default defineEventHandler(async (event) => {
  const { user } = await forumViewer(event)
  const { type, id } = await readValidated(event, z.object({ type: z.enum(['thread', 'post']), id: z.string().length(26) }))
  const db = useDb()
  const table = type === 'thread' ? forumThreads : forumPosts
  const [target] = await db.select({ id: table.id, userId: table.userId }).from(table).where(eq(table.publicId, id))
  if (!target) throw createError({ statusCode: 404, message: 'Mensaje no encontrado.' })
  if (target.userId === user.id) throw createError({ statusCode: 400, message: 'No puedes reportar tu propio mensaje.' })
  const [already] = await db
    .select({ n: sql<number>`1` })
    .from(forumReports)
    .where(and(eq(forumReports.userId, user.id), eq(forumReports.targetType, type), eq(forumReports.targetId, target.id)))
  if (already) return { ok: true }
  await db.insert(forumReports).values({ userId: user.id, targetType: type, targetId: target.id })
  await db
    .update(table)
    .set({ reports: sql`${table.reports} + 1`, status: sql`IF(${table.reports} + 1 >= ${AUTO_HIDE_REPORTS}, 'hidden', ${table.status})` })
    .where(eq(table.id, target.id))
  return { ok: true }
})
