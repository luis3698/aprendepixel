/*
 * Service worker de notificaciones push (Firebase Cloud Messaging).
 * Firebase lo registra solo, con su propio alcance, al activar las notificaciones.
 * No importa el SDK de Firebase: lee el mensaje directamente (solo campos «data»).
 *
 * Logros, retos y avisos con portada llevan una imagen pixel art (public/notificaciones) y, en celulares que
 * lo permiten, una vibración de celebración. Solo en logros y retos («celebrated»), si el sitio está abierto y
 * a la vista, la notificación llega en silencio y se cierra sola: la página ya muestra el aviso animado.
 */
const IMAGES = ['trophy', 'flame', 'star', 'book', 'home', 'reto']

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('push', (event) => {
  let payload = {}
  try {
    payload = event.data ? event.data.json() : {}
  } catch {
    payload = {}
  }
  const data = payload.data || {}
  const title = String(data.title || 'AprendePixel').slice(0, 80)
  const body = String(data.body || '').slice(0, 240)
  // Solo rutas del propio sitio y solo imágenes conocidas.
  const link = typeof data.link === 'string' && /^\/(?!\/)/.test(data.link) ? data.link : '/perfil'
  const image = IMAGES.includes(data.image) ? data.image : null

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
      // Solo logros y retos (celebrated) se silencian con el sitio a la vista; un aviso de la administración siempre se muestra.
      const onScreen = data.celebrated === '1' && list.some((c) => new URL(c.url).origin === self.location.origin && c.visibilityState === 'visible')
      const tag = payload.fcmMessageId || `ap-${Date.now()}`
      await self.registration.showNotification(title, {
        body,
        icon: image ? `/notificaciones/${image}.png` : '/icons/icon-192.png',
        image: image ? `/notificaciones/${image}-banner.png` : undefined,
        badge: '/icons/icon-192.png',
        lang: 'es-CO',
        tag,
        silent: onScreen,
        vibrate: image && !onScreen ? [90, 50, 90, 50, 220] : undefined,
        data: { link },
      })
      if (onScreen) {
        // Ya se ve el aviso animado en la página: se cierra sola en unos segundos.
        await new Promise((r) => setTimeout(r, 4000))
        const shown = await self.registration.getNotifications({ tag })
        shown.forEach((n) => n.close())
      }
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = new URL((event.notification.data && event.notification.data.link) || '/perfil', self.location.origin).href
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (new URL(client.url).origin === self.location.origin && 'focus' in client) {
          client.navigate(url)
          return client.focus()
        }
      }
      return self.clients.openWindow(url)
    }),
  )
})
