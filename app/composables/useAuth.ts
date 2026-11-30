import type { FetchError } from 'ofetch'

export type Me = {
  roles: ('student' | 'teacher' | 'guardian' | 'editor' | 'admin')[]
  id: string
  email: string
  status: 'pending' | 'active' | 'suspended' | 'deleted'
  emailVerified: boolean
  profile: {
    alias: string
    avatarCode: string | null
    gradeNumber: number | null
    municipalityCode: string | null
    municipalityName: string | null
    departmentName: string | null
    schoolId: number | null
    schoolName: string | null
    rankingVisibility: 'private' | 'school' | 'public'
    textSize: number
    highContrast: boolean
    reducedMotion: boolean
    ttsEnabled: boolean
    theme: 'dark' | 'light' | 'system'
    onboardingDone: boolean
  } | null
}

/** Estado de sesión compartido en toda la app. */
export function useAuth() {
  const user = useState<Me | null>('auth-user', () => null)
  const loaded = useState('auth-loaded', () => false)

  async function refresh() {
    const fetcher = import.meta.server ? useRequestFetch() : $fetch
    user.value = await fetcher<Me | null>('/api/auth/me').catch(() => null)
    loaded.value = true
    syncServiceWorkerUser(user.value)
    return user.value
  }

  async function logout() {
    const offline = useOffline()
    // Intentar enviar lo pendiente antes de salir; lo que no se pueda enviar se pierde (no puede quedar a nombre de otra persona).
    await offline.flush()
    if (offline.pending.value && !confirm(`Tienes ${offline.pending.value} respuestas sin enviar porque no hay conexión. Si cierras sesión se perderán. ¿Cerrar sesión de todos modos?`)) return
    // Este navegador deja de recibir notificaciones de la cuenta (equipos compartidos).
    await usePush().disable().catch(() => {})
    // Cierre seguro: solo se da por cerrada la sesión si el servidor la revocó.
    // Sin conexión, la cookie seguiría siendo válida en el servidor: en un equipo compartido otra persona podría entrar.
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
    } catch {
      alert('Necesitas conexión a internet para cerrar sesión de forma segura. Inténtalo de nuevo cuando vuelva la señal.')
      return
    }
    // También se cierra la sesión de Firebase en este navegador.
    await import('firebase/auth').then(({ signOut }) => signOut(useFirebaseAuth())).catch(() => {})
    await offline.clearUserData()
    user.value = null
    await navigateTo('/')
  }

  /** Indica al service worker de quién son los datos guardados: si cambia la persona (o no hay sesión), se borran. */
  function syncServiceWorkerUser(me: Me | null) {
    if (import.meta.server || !('serviceWorker' in navigator)) return
    navigator.serviceWorker.ready
      .then((reg) => reg.active?.postMessage({ type: 'SET_USER', id: me?.id ?? null }))
      .catch(() => {})
  }

  /**
   * Abre la sesión de AprendePixel a partir del usuario de Firebase que acaba de ingresar.
   * `register` solo al crear la cuenta; `revokeOthers` tras cambiar la contraseña.
   */
  async function startSession(idToken: string, extra: { register?: { alias: string; accountType: string; acceptTerms: boolean }; revokeOthers?: boolean } = {}) {
    await $fetch('/api/auth/session', { method: 'POST', body: { idToken, ...extra } })
    return refresh()
  }

  /** Destino correcto según el estado de la cuenta. */
  function homeFor(me: Me | null) {
    if (!me) return '/acceso'
    if (me.status === 'pending') return '/verificar-correo'
    if (me.roles.includes('teacher')) return '/docente'
    if (me.roles.includes('guardian')) return '/acudiente'
    if (!me.profile?.onboardingDone) return '/bienvenida'
    return '/perfil'
  }

  return { user, loaded, refresh, startSession, logout, homeFor, syncServiceWorkerUser, isLoggedIn: computed(() => !!user.value) }
}

/** Extrae un mensaje legible y el campo con error de una respuesta de la API. */
export function apiError(e: unknown): { message: string; field?: string } {
  const err = e as FetchError<{ statusMessage?: string; message?: string; data?: { field?: string } }>
  // El servidor envía el texto para la persona en «message» (o en «statusMessage» en respuestas antiguas).
  const message =
    err?.data?.message ?? err?.data?.statusMessage ?? err?.statusMessage ?? (err?.statusCode ? undefined : 'Sin conexión. Revisa tu internet e intenta de nuevo.')
  return { message: message ?? 'Ocurrió un error inesperado. Intenta de nuevo.', field: err?.data?.data?.field }
}
