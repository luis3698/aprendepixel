import { eq } from 'drizzle-orm'
import { certificateAssets } from '../../database/schema'

/**
 * GET /api/certificate-assets/:id — imagen de un certificado (firma, logo o fondo).
 * Es pública porque los certificados se pueden verificar sin iniciar sesión. Solo sirve PNG o JPG ya validados.
 */
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') ?? ''
  if (!/^[0-9A-HJKMNP-TV-Z]{26}$/.test(id)) throw createError({ statusCode: 404, message: 'Imagen no encontrada.' })
  const [a] = await useDb().select({ data: certificateAssets.data, mime: certificateAssets.mime }).from(certificateAssets).where(eq(certificateAssets.publicId, id))
  if (!a) throw createError({ statusCode: 404, message: 'Imagen no encontrada.' })
  setResponseHeaders(event, {
    'Content-Type': a.mime,
    'Cache-Control': 'public, max-age=86400',
    'Content-Disposition': 'inline',
    'Content-Security-Policy': "default-src 'none'",
  })
  return a.data
})
