/**
 * Estudio sin conexión:
 * - Cola de acciones pendientes (respuestas de práctica, lecciones completadas) guardada en IndexedDB
 *   del dispositivo; se envía en orden al volver la conexión.
 * - Descarga de cursos: pide al service worker guardar las páginas y el contenido del curso.
 * - Al cerrar sesión se borra todo lo guardado (equipos compartidos).
 */
type Pending = { id?: number; url: string; method: 'POST'; body: unknown; label: string; createdAt: number; userId: string }

const DB = 'aprendepixel'
const STORE = 'pendientes'
const DOWNLOADS_KEY = 'ap-descargas'

function idb<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1)
    open.onupgradeneeded = () => open.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true })
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      // Cualquier error síncrono (p. ej. datos que no se pueden copiar) debe rechazar la promesa, no dejarla colgada.
      try {
        const tx = open.result.transaction(STORE, mode)
        const req = fn(tx.objectStore(STORE))
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
        tx.oncomplete = () => open.result.close()
      } catch (e) {
        open.result.close()
        reject(e)
      }
    }
  })
}

/** ¿El error es por falta de red (y no una respuesta del servidor)? */
export function isNetworkError(e: unknown) {
  const err = e as { statusCode?: number; response?: unknown }
  return !err?.statusCode && !err?.response
}

export function useOffline() {
  const online = useState('offline-online', () => true)
  const pending = useState('offline-pending', () => 0)
  const syncing = useState('offline-syncing', () => false)
  const downloaded = useState<string[]>('offline-downloads', () => [])
  const { user } = useAuth()

  async function countPending() {
    if (import.meta.server) return
    try {
      const all = await idb<Pending[]>('readonly', (s) => s.getAll())
      pending.value = all.filter((p) => p.userId === user.value?.id).length
    } catch {
      pending.value = 0
    }
  }

  async function enqueue(item: Omit<Pending, 'createdAt' | 'userId'>) {
    if (!user.value) return
    // Copia plana: los objetos reactivos de Vue (Proxy) no se pueden guardar en IndexedDB.
    const plain = JSON.parse(JSON.stringify({ ...item, createdAt: Date.now(), userId: user.value.id })) as Pending
    await idb('readwrite', (s) => s.add(plain))
    await countPending()
  }

  /** Envía las acciones pendientes en orden. Se detiene si vuelve a faltar la red. */
  async function flush() {
    if (import.meta.server || syncing.value || !navigator.onLine || !user.value) return { sent: 0 }
    syncing.value = true
    let sent = 0
    try {
      const all = (await idb<Pending[]>('readonly', (s) => s.getAll())).filter((p) => p.userId === user.value?.id)
      for (const p of all) {
        try {
          await $fetch(p.url, { method: p.method, body: p.body as Record<string, unknown> })
        } catch (e) {
          if (isNetworkError(e)) break // sin red otra vez: se reintenta después
          // Error del servidor (p. ej. 4xx): la acción ya no es válida; se descarta para no bloquear la cola.
        }
        await idb('readwrite', (s) => s.delete(p.id!))
        sent++
      }
    } finally {
      syncing.value = false
      await countPending()
    }
    return { sent }
  }

  function readDownloads() {
    try {
      downloaded.value = JSON.parse(localStorage.getItem(DOWNLOADS_KEY) ?? '[]')
    } catch {
      downloaded.value = []
    }
  }

  /** Pide al service worker guardar estas URL. Devuelve el resultado o null si no hay service worker. */
  async function cacheUrls(urls: string[], onProgress?: (done: number, total: number) => void) {
    const reg = await navigator.serviceWorker?.ready
    if (!reg?.active) return null
    return new Promise<{ done: number; failed: number }>((resolve) => {
      const channel = new MessageChannel()
      channel.port1.onmessage = (ev) => {
        if (ev.data.finished) resolve({ done: ev.data.done, failed: ev.data.failed })
        else if (ev.data.total) onProgress?.(ev.data.progress, ev.data.total)
      }
      reg.active!.postMessage({ type: 'CACHE_URLS', urls }, [channel.port2])
    })
  }

  async function downloadCourse(slug: string, lessonKeys: string[], onProgress?: (done: number, total: number) => void) {
    const urls = [
      '/cursos',
      '/perfil',
      `/cursos/${slug}`,
      '/api/auth/me',
      '/api/me/learning',
      '/api/courses',
      `/api/courses/${slug}`,
      ...lessonKeys.flatMap((k) => [`/cursos/${slug}/leccion/${k}`, `/api/courses/${slug}/lessons/${k}`]),
    ]
    const result = await cacheUrls(urls, onProgress)
    if (result && result.failed === 0) {
      readDownloads()
      if (!downloaded.value.includes(slug)) downloaded.value = [...downloaded.value, slug]
      try {
        localStorage.setItem(DOWNLOADS_KEY, JSON.stringify(downloaded.value))
      } catch {
        /* sin almacenamiento local: la descarga funciona, solo no se recuerda la marca */
      }
    }
    return result
  }

  /** Al cerrar sesión: borrar copias con datos personales, la cola y las marcas de descarga. */
  async function clearUserData() {
    if (import.meta.server) return
    try {
      const reg = await navigator.serviceWorker?.getRegistration()
      if (reg?.active) {
        await new Promise<void>((resolve) => {
          const channel = new MessageChannel()
          channel.port1.onmessage = () => resolve()
          reg.active!.postMessage({ type: 'CLEAR_USER_DATA' }, [channel.port2])
          setTimeout(resolve, 2000)
        })
      }
      await idb('readwrite', (s) => s.clear())
      localStorage.removeItem(DOWNLOADS_KEY)
    } catch {
      /* nada que borrar */
    }
    downloaded.value = []
    pending.value = 0
  }

  return { online, pending, syncing, downloaded, enqueue, flush, countPending, readDownloads, downloadCourse, clearUserData }
}
