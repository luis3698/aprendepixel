/**
 * Notificaciones push en este navegador (Firebase Cloud Messaging).
 * El token se guarda en el servidor ligado a la cuenta; el permiso lo da la persona en el navegador.
 */
const TOKEN_KEY = 'ap-push-token'

export function usePush() {
  const state = useState<'unknown' | 'unsupported' | 'demo' | 'default' | 'granted' | 'denied' | 'enabled'>('push-state', () => 'unknown')
  const busy = ref(false)
  const error = ref('')

  async function refresh() {
    if (import.meta.server) return
    if (firebaseIsDemo()) return (state.value = 'demo')
    const { isSupported } = await import('firebase/messaging')
    if (!('Notification' in window) || !(await isSupported().catch(() => false))) return (state.value = 'unsupported')
    const saved = safeGet(TOKEN_KEY)
    state.value = Notification.permission === 'granted' && saved ? 'enabled' : Notification.permission
  }

  async function enable() {
    error.value = ''
    busy.value = true
    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') {
        state.value = permission
        error.value = permission === 'denied' ? 'Bloqueaste las notificaciones. Actívalas en la configuración del navegador (ícono del candado).' : ''
        return
      }
      const { getMessaging, getToken } = await import('firebase/messaging')
      const cfg = firebasePublicConfig()
      if (!cfg.vapidKey) throw new Error('Falta la clave VAPID en la configuración.')
      const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/firebase-cloud-messaging-push-scope' })
      const token = await getToken(getMessaging(useFirebaseApp()), { vapidKey: cfg.vapidKey, serviceWorkerRegistration: registration })
      await $fetch('/api/me/push-token', { method: 'POST', body: { token } })
      safeSet(TOKEN_KEY, token)
      state.value = 'enabled'
    } catch (e) {
      error.value = e instanceof Error && e.message.startsWith('Falta') ? e.message : 'No pudimos activar las notificaciones. Inténtalo de nuevo.'
    } finally {
      busy.value = false
    }
  }

  async function disable() {
    error.value = ''
    busy.value = true
    try {
      const token = safeGet(TOKEN_KEY)
      if (token) {
        await $fetch('/api/me/push-token', { method: 'DELETE', body: { token } }).catch(() => {})
        const { getMessaging, deleteToken } = await import('firebase/messaging')
        await deleteToken(getMessaging(useFirebaseApp())).catch(() => {})
      }
      safeSet(TOKEN_KEY, null)
      state.value = typeof Notification !== 'undefined' && Notification.permission === 'denied' ? 'denied' : 'default'
    } finally {
      busy.value = false
    }
  }

  return { state, busy, error, refresh, enable, disable }
}

function safeGet(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function safeSet(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* almacenamiento bloqueado: no pasa nada */
  }
}
