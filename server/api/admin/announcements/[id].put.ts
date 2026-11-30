import { eq } from 'drizzle-orm'
import { announcements } from '../../../database/schema'

/** PUT /api/admin/announcements/:id — edita un anuncio (o lo activa / desactiva). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const id = getRouterParam(event, 'id') ?? ''
  const data = await readValidated(event, announcementSchema)
  const [r] = await useDb().update(announcements).set(announcementValues(data)).where(eq(announcements.publicId, id))
  if (!r.affectedRows) throw createError({ statusCode: 404, message: 'Anuncio no encontrado.' })
  await audit(event, 'announcement.update', 'announcement', id, `${data.active ? 'Guardó' : 'Desactivó'} el anuncio «${data.title}»`)
  return { ok: true }
})
