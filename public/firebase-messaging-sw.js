/*
 * Service worker de notificaciones push (Firebase Cloud Messaging).
 * Firebase lo registra solo, con su propio alcance, al activar las notificaciones.
 * No importa el SDK de Firebase: lee el mensaje directamente (solo campos «data»).
 */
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
  // Solo rutas del propio sitio.
  const link = typeof data.link === 'string' && /^\/(?!\/)/.test(data.link) ? data.link : '/perfil'
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      lang: 'es-CO',
      tag: payload.fcmMessageId || undefined,
      data: { link },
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
