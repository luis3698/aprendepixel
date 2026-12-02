import { eq } from 'drizzle-orm'
import { announcementImages } from '../../../database/schema'

/** GET /api/announcements/image/:id — portada de un anuncio (el id es único e inalterable, por eso se guarda en caché). */
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''
  if (!/^[0-9A-Z]{26}$/.test(id)) throw createError({ statusCode: 404, message: 'Imagen no encontrada.' })
  const [img] = await useDb().select({ mime: announcementImages.mime, data: announcementImages.data }).from(announcementImages).where(eq(announcementImages.publicId, id))
  if (!img) throw createError({ statusCode: 404, message: 'Imagen no encontrada.' })
  setHeader(event, 'Content-Type', img.mime)
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  return img.data
})
