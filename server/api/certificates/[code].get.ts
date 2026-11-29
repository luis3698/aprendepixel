/** GET /api/certificates/:code — verificación pública de un certificado (solo alias, curso y fechas). */
export default defineEventHandler(async (event) => {
  const cert = await getCertificate(getRouterParam(event, 'code') ?? '')
  if (!cert) throw createError({ statusCode: 404, statusMessage: 'No encontramos un certificado con ese código.' })
  return cert
})
