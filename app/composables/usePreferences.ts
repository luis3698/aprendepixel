/**
 * Preferencias de accesibilidad: tamaño de texto, alto contraste, movimiento reducido y lectura en voz alta.
 * - Con sesión: se guardan en la cuenta (sirven en cualquier dispositivo).
 * - Sin sesión: solo en este navegador (localStorage, como comodidad; puede no estar disponible).
 * Se aplican como atributos en <html> para que el CSS las use en toda la app.
 */
export type Theme = 'dark' | 'light' | 'system'
export type Preferences = { textSize: number; highContrast: boolean; reducedMotion: boolean; ttsEnabled: boolean; theme: Theme }

const DEFAULTS: Preferences = { textSize: 100, highContrast: false, reducedMotion: false, ttsEnabled: false, theme: 'dark' }
const STORAGE_KEY = 'ap-preferencias'
export const TEXT_SIZES = [90, 100, 115, 130, 150] as const

function readLocal(): Partial<Preferences> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}
function writeLocal(p: Preferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    /* almacenamiento no disponible (modo privado): se aplica solo en esta visita */
  }
}

export function applyPreferences(p: Preferences) {
  if (import.meta.server) return
  const html = document.documentElement
  html.style.setProperty('--text-scale', String(p.textSize / 100))
  html.dataset.contrast = p.highContrast ? 'high' : 'normal'
  html.dataset.motion = p.reducedMotion ? 'reduce' : 'normal'
  // Tema: «Automático» sigue al sistema operativo (y cambia si el sistema cambia).
  const light = p.theme === 'light' || (p.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: light)').matches)
  html.dataset.theme = light ? 'light' : 'dark'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f8f5' : '#0b120e')
}
if (import.meta.client) {
  window.matchMedia?.('(prefers-color-scheme: light)').addEventListener?.('change', () => {
    const p = useState<Preferences>('preferences').value
    if (p?.theme === 'system') applyPreferences(p)
  })
}

export function usePreferences() {
  const prefs = useState<Preferences>('preferences', () => ({ ...DEFAULTS }))
  const { user } = useAuth()

  /** Carga: la cuenta manda si hay sesión; si no, el navegador. */
  function load() {
    const p = user.value?.profile
    prefs.value = p
      ? { textSize: p.textSize, highContrast: p.highContrast, reducedMotion: p.reducedMotion, ttsEnabled: p.ttsEnabled, theme: p.theme ?? 'dark' }
      : { ...DEFAULTS, ...readLocal() }
    applyPreferences(prefs.value)
    writeLocal(prefs.value)
  }

  async function update(patch: Partial<Preferences>) {
    prefs.value = { ...prefs.value, ...patch }
    applyPreferences(prefs.value)
    writeLocal(prefs.value)
    if (user.value) {
      await $fetch('/api/profile/preferences', { method: 'PATCH', body: patch }).catch(() => {
        /* sin conexión: queda aplicado localmente */
      })
      if (user.value.profile) Object.assign(user.value.profile, patch)
    }
  }

  /** Movimiento reducido efectivo: preferencia propia o del sistema operativo. */
  const reduceMotion = computed(
    () => prefs.value.reducedMotion || (import.meta.client && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )

  return { prefs, load, update, reduceMotion }
}
