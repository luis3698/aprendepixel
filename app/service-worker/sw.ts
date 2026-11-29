/// <reference lib="webworker" />
/**
 * Service worker de AprendePixel (estrategia buildSW del módulo PWA).
 *
 * - Archivos de la app (JS, CSS, íconos, página sin conexión): precargados.
 * - Páginas y contenido de cursos: "red primero" (siempre lo más reciente); sin señal, la última copia guardada.
 * - Cuentas y respuestas: NUNCA se guardan en caché (excepto la sesión actual, para seguir estudiando sin red).
 * - Al cerrar sesión, la app pide borrar las copias con datos de la persona (equipos compartidos).
 */
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from 'workbox-precaching'
import { registerRoute, setCatchHandler } from 'workbox-routing'
import { CacheFirst, NetworkFirst, NetworkOnly } from 'workbox-strategies'
import { ExpirationPlugin } from 'workbox-expiration'
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { clientsClaim } from 'workbox-core'

declare const self: ServiceWorkerGlobalScope & { __WB_MANIFEST: Array<{ url: string; revision: string | null }> }

const PAGES = 'ap-paginas'
const API = 'ap-contenido'
const FONTS = 'ap-fuentes'
const META = 'ap-meta'
const USER_KEY = '/__usuario-actual'
const OFFLINE_PAGE = '/offline'

/**
 * Las copias guardadas pertenecen a UNA persona. Si la app informa otra (o ninguna, p. ej. sesión vencida),
 * se borran páginas y contenido antes de seguir: así nunca se muestran datos de otra cuenta.
 */
async function setCurrentUser(id: string | null) {
  const meta = await caches.open(META)
  const prev = await meta.match(USER_KEY)
  const prevId = prev ? await prev.text() : null
  if (prevId !== id) await Promise.all([caches.delete(PAGES), caches.delete(API)])
  if (id) await meta.put(USER_KEY, new Response(id))
  else await meta.delete(USER_KEY)
}

/** Solo se guardan sin conexión las páginas de estudio (no cuentas, paneles ni puntajes). */
const OFFLINE_PAGES = [/^\/cursos(\/|$)/, /^\/perfil$/, /^\/repaso$/]

self.skipWaiting()
clientsClaim()
cleanupOutdatedCaches()
precacheAndRoute(self.__WB_MANIFEST)

/** API que se puede leer sin conexión: catálogo, cursos, lecciones, rutas y la sesión actual. */
const CACHEABLE_API = [/^\/api\/courses(\/|$|\?)/, /^\/api\/paths(\/|$)/, /^\/api\/geo\/departments$/, /^\/api\/auth\/me$/, /^\/api\/me\/learning$/]

// Páginas de estudio: red primero, con espera máxima de 4 s antes de usar la copia.
registerRoute(
  ({ request, url }) => request.mode === 'navigate' && OFFLINE_PAGES.some((r) => r.test(url.pathname)),
  new NetworkFirst({ cacheName: PAGES, networkTimeoutSeconds: 4, plugins: [new ExpirationPlugin({ maxEntries: 150, maxAgeSeconds: 30 * 86400 })] }),
)
// Demás páginas: siempre de la red (nunca se guardan); sin red, la página amable de "sin conexión".
registerRoute(({ request }) => request.mode === 'navigate', new NetworkOnly())

// Contenido de la API (solo GET de la lista permitida).
registerRoute(
  ({ url, request }) => request.method === 'GET' && url.origin === self.location.origin && CACHEABLE_API.some((r) => r.test(url.pathname)),
  new NetworkFirst({ cacheName: API, networkTimeoutSeconds: 4, plugins: [new ExpirationPlugin({ maxEntries: 400, maxAgeSeconds: 30 * 86400 })] }),
)

// Tipografías de Google Fonts: casi nunca cambian.
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: FONTS,
    // Las respuestas de otro origen llegan "opacas" (estado 0): hay que permitirlas explícitamente.
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] }), new ExpirationPlugin({ maxEntries: 20, maxAgeSeconds: 365 * 86400 })],
  }),
)

// Sin red y sin copia guardada: página amable de "sin conexión" para navegaciones.
setCatchHandler(async ({ request }) => {
  if (request.mode === 'navigate') return (await matchPrecache(OFFLINE_PAGE)) ?? Response.error()
  return Response.error()
})

self.addEventListener('message', (event) => {
  const data = event.data as { type?: string; urls?: string[] } | undefined
  const port = event.ports[0]

  // Cerrar sesión: borrar todo lo que pueda contener datos personales.
  if (data?.type === 'CLEAR_USER_DATA') {
    event.waitUntil(setCurrentUser(null).then(() => port?.postMessage({ ok: true })))
  }

  // La app informa quién tiene la sesión; si cambió, se borran las copias de la persona anterior.
  if (data?.type === 'SET_USER') {
    const id = (event.data as { id?: string | null }).id
    event.waitUntil(setCurrentUser(typeof id === 'string' && /^[0-9A-Z]{26}$/.test(id) ? id : null))
  }

  // Descargar un curso: guardar páginas y contenido indicados por la app (misma origen únicamente).
  if (data?.type === 'CACHE_URLS' && Array.isArray(data.urls)) {
    event.waitUntil(
      (async () => {
        let done = 0
        let failed = 0
        for (const u of data.urls!) {
          const url = new URL(u, self.location.origin)
          if (url.origin !== self.location.origin) continue
          const isApi = url.pathname.startsWith('/api/')
          if (isApi && !CACHEABLE_API.some((r) => r.test(url.pathname))) continue
          try {
            const res = await fetch(url, { credentials: 'same-origin' })
            if (!res.ok) throw new Error(String(res.status))
            await (await caches.open(isApi ? API : PAGES)).put(url, res)
            done++
          } catch {
            failed++
          }
          port?.postMessage({ progress: done + failed, total: data.urls!.length })
        }
        port?.postMessage({ finished: true, done, failed })
      })(),
    )
  }
})
