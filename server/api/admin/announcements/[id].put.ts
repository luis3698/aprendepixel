import { eq } from 'drizzle-orm'
import { announcements } from '../../../database/schema'

/** PUT /api/admin/announcements/:id — edita un anuncio (o lo activa / desactiva). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const id = getRouterParam(event, 'id') ?? ''
  const data = await readValidated(event, announcementSchema)
  await assertImageExists(data.imageId)
  const [before] = await useDb().select({ imageId: announcements.imageId }).from(announcements).where(eq(announcements.publicId, id))
  if (!before) throw createError({ statusCode: 404, message: 'Anuncio no encontrado.' })
  await useDb().update(announcements).set(announcementValues(data)).where(eq(announcements.publicId, id))
  // Si se quitó o cambió la portada, la anterior se borra (nadie más la usa).
  if (before.imageId && before.imageId !== (data.imageId || null)) await dropImageIfOrphan(before.imageId)
  await audit(event, 'announcement.update', 'announcement', id, `${data.active ? 'Guardó' : 'Desactivó'} el anuncio «${data.title}»`)
  return { ok: true }
})
