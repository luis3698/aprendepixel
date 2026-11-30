/**
 * Protección CSRF para la API: toda petición que modifica datos debe venir del mismo sitio.
 * Complementa la cookie SameSite=Lax. Se rechazan peticiones cross-site.
 */
export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/')) return
  const method = event.method
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return

  const fetchSite = getRequestHeader(event, 'sec-fetch-site')
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
    throw createError({ statusCode: 403, statusMessage: 'Origen no permitido.' })
  }
  const origin = getRequestHeader(event, 'origin')
  if (origin) {
    const host = getRequestHeader(event, 'x-forwarded-host') ?? getRequestHeader(event, 'host')
    let originHost = ''
    try {
      originHost = new URL(origin).host
    } catch {
      // Origen inválido o «null» (p. ej. iframes con sandbox): se rechaza.
    }
    if (!originHost || originHost !== host) {
      throw createError({ statusCode: 403, statusMessage: 'Origen no permitido.' })
    }
  }
})
