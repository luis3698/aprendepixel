import { ulid } from 'ulid'
import { announcementImages } from '../../../database/schema'

/**
 * POST /api/admin/announcements/image — sube la portada de un anuncio (PNG o JPG, hasta 2 MB).
 * El formato se comprueba por los bytes del archivo; SVG y otros formatos se rechazan.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const parts = await readMultipartFormData(event)
  const file = parts?.find((p) => p.name === 'file' && p.filename)
  if (!file?.data?.length) throw createError({ statusCode: 400, message: 'Elige un archivo PNG o JPG.' })
  if (file.data.length > CERT_ASSET_MAX_BYTES) throw createError({ statusCode: 400, message: 'La imagen pesa más de 2 MB. Redúcela e inténtalo de nuevo.' })
  const info = imageInfo(file.data)
  if (!info) throw createError({ statusCode: 400, message: 'Solo se aceptan imágenes PNG o JPG.' })
  if (!info.width || !info.height || info.width > 4000 || info.height > 4000) throw createError({ statusCode: 400, message: 'La imagen debe medir como máximo 4000 × 4000 píxeles.' })

  const publicId = ulid()
  await useDb().insert(announcementImages).values({
    publicId,
    mime: info.mime,
    width: info.width,
    height: info.height,
    size: file.data.length,
    data: file.data,
    createdByUserId: admin.id,
  })
  await audit(event, 'announcement.image_upload', 'announcement_image', publicId, `Subió una portada de anuncio (${info.width}×${info.height})`)
  return { id: publicId, width: info.width, height: info.height }
})
