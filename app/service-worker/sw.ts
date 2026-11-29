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
import { CacheFirst, NetworkFirst } from 'workbox-strategies'
import { ExpirationPlugin } from 'workbox-expiration'
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { clientsClaim } from 'workbox-core'

declare const self: ServiceWorkerGlobalScope & { __WB_MANIFEST: Array<{ url: string; revision: string | null }> }

const PAGES = 'ap-paginas'
const API = 'ap-contenido'
const FONTS = 'ap-fuentes'
const OFFLINE_PAGE = '/offline.html'

self.skipWaiting()
clientsClaim()
cleanupOutdatedCaches()
precacheAndRoute(self.__WB_MANIFEST)

/** API que se puede leer sin conexión: catálogo, cursos, lecciones, rutas y la sesión actual. */
const CACHEABLE_API = [/^\/api\/courses(\/|$|\?)/, /^\/api\/paths(\/|$)/, /^\/api\/geo\/departments$/, /^\/api\/auth\/me$/, /^\/api\/me\/learning$/]

// Páginas (navegación): red primero, con espera máxima de 4 s antes de usar la copia.
registerRoute(
  ({ request }) => request.mode === 'navigate',
  new NetworkFirst({ cacheName: PAGES, networkTimeoutSeconds: 4, plugins: [new ExpirationPlugin({ maxEntries: 150, maxAgeSeconds: 30 * 86400 })] }),
)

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
    event.waitUntil(Promise.all([caches.delete(PAGES), caches.delete(API)]).then(() => port?.postMessage({ ok: true })))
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
