import { eq } from 'drizzle-orm'
import { announcements } from '../../../database/schema'

/** DELETE /api/admin/announcements/:id — borra un anuncio. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const id = getRouterParam(event, 'id') ?? ''
  const [a] = await useDb().select({ title: announcements.title, imageId: announcements.imageId }).from(announcements).where(eq(announcements.publicId, id))
  if (!a) throw createError({ statusCode: 404, message: 'Anuncio no encontrado.' })
  await useDb().delete(announcements).where(eq(announcements.publicId, id))
  await dropImageIfOrphan(a.imageId)
  await audit(event, 'announcement.delete', 'announcement', id, `Borró el anuncio «${a.title}»`)
  return { ok: true }
})
