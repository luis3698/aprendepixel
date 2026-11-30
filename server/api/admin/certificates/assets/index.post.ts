import { ulid } from 'ulid'
import { certificateAssets } from '../../../../database/schema'

/**
 * POST /api/admin/certificates/assets — sube una imagen (firma, logo o fondo) en PNG o JPG, hasta 2 MB.
 * El formato se comprueba por los bytes del archivo; SVG y otros formatos se rechazan.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const parts = await readMultipartFormData(event)
  const file = parts?.find((p) => p.name === 'file' && p.filename)
  const field = (n: string) => parts?.find((p) => p.name === n && !p.filename)?.data.toString('utf8').trim() ?? ''
  if (!file?.data?.length) throw createError({ statusCode: 400, message: 'Elige un archivo PNG o JPG.' })
  if (file.data.length > CERT_ASSET_MAX_BYTES) throw createError({ statusCode: 400, message: 'La imagen pesa más de 2 MB. Redúcela e inténtalo de nuevo.' })
  const info = imageInfo(file.data)
  if (!info) throw createError({ statusCode: 400, message: 'Solo se aceptan imágenes PNG o JPG.' })
  if (!info.width || !info.height || info.width > 6000 || info.height > 6000) throw createError({ statusCode: 400, message: 'La imagen debe medir como máximo 6000 × 6000 píxeles.' })
  const kind = (['signature', 'logo', 'image'] as const).find((k) => k === field('kind')) ?? 'image'
  const name = (field('name') || file.filename || 'Imagen').replace(/\.(png|jpe?g)$/i, '').slice(0, 120)

  const publicId = ulid()
  await useDb().insert(certificateAssets).values({
    publicId,
    name,
    kind,
    mime: info.mime,
    width: info.width,
    height: info.height,
    size: file.data.length,
    data: file.data,
    createdByUserId: admin.id,
  })
  await audit(event, 'certificate.asset_upload', 'certificate_asset', publicId, `Subió la imagen «${name}» (${kind})`)
  return { id: publicId, name, kind, width: info.width, height: info.height }
})
