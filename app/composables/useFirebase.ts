import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'

/**
 * Firebase Authentication en el navegador (solo cliente).
 * En desarrollo se conecta al emulador local; en producción, al proyecto real.
 */
let auth: Auth | undefined

export type PublicFirebaseConfig = { apiKey: string; authDomain: string; projectId: string; messagingSenderId: string; appId: string; vapidKey: string; authEmulatorUrl: string; aiModel?: string; aiFallbackModel?: string; appCheckSiteKey?: string; appCheckProvider?: 'v3' | 'enterprise' }

export const firebasePublicConfig = () => useRuntimeConfig().public.firebase as PublicFirebaseConfig

/** true si el sitio usa el proyecto de demostración o el emulador (sin notificaciones push ni chat). */
export const firebaseIsDemo = () => {
  const cfg = firebasePublicConfig()
  return !!cfg.authEmulatorUrl || cfg.projectId.startsWith('demo-')
}

/** App de Firebase del navegador (una sola instancia). */
export function useFirebaseApp(): FirebaseApp {
  if (import.meta.server) throw new Error('Firebase solo se usa en el navegador.')
  const cfg = firebasePublicConfig()
  return (
    getApps()[0] ??
    initializeApp({ apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId, messagingSenderId: cfg.messagingSenderId || undefined, appId: cfg.appId || undefined })
  )
}

let appCheckReady: Promise<void> | undefined

/**
 * Firebase App Check: demuestra que las llamadas vienen de este sitio (y no de un script que abuse del chat).
 * Solo se activa si hay clave de sitio de reCAPTCHA (v3 o Enterprise) en la configuración.
 */
export function ensureAppCheck(): Promise<void> {
  const { appCheckSiteKey: key, appCheckProvider } = firebasePublicConfig()
  if (!key) return Promise.resolve()
  appCheckReady ??= import('firebase/app-check').then(({ initializeAppCheck, ReCaptchaEnterpriseProvider, ReCaptchaV3Provider }) => {
    const provider = appCheckProvider === 'enterprise' ? new ReCaptchaEnterpriseProvider(key) : new ReCaptchaV3Provider(key)
    initializeAppCheck(useFirebaseApp(), { provider, isTokenAutoRefreshEnabled: true })
  })
  return appCheckReady
}

export function useFirebaseAuth(): Auth {
  if (import.meta.server) throw new Error('Firebase Auth solo se usa en el navegador.')
  if (auth) return auth
  const cfg = firebasePublicConfig()
  auth = getAuth(useFirebaseApp())
  auth.languageCode = 'es'
  if (cfg.authEmulatorUrl) connectAuthEmulator(auth, cfg.authEmulatorUrl, { disableWarnings: true })
  return auth
}

/** Mensajes en español para los errores de Firebase Authentication. */
export function firebaseErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? ''
  const MESSAGES: Record<string, string> = {
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/wrong-password': 'Correo o contraseña incorrectos.',
    'auth/user-not-found': 'Correo o contraseña incorrectos.',
    'auth/invalid-email': 'Escribe un correo válido.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese correo. Inicia sesión.',
    'auth/weak-password': 'La contraseña es muy débil: usa al menos 8 caracteres con letras y números.',
    'auth/too-many-requests': 'Hiciste muchos intentos. Espera unos minutos e inténtalo de nuevo.',
    'auth/network-request-failed': 'No hay conexión. Revisa tu internet e inténtalo de nuevo.',
    'auth/expired-action-code': 'El enlace ya venció. Pide uno nuevo.',
    'auth/invalid-action-code': 'El enlace no es válido o ya se usó. Pide uno nuevo.',
    'auth/user-disabled': 'Esta cuenta está deshabilitada.',
    'auth/requires-recent-login': 'Por seguridad, vuelve a escribir tu contraseña.',
    'auth/user-mismatch': 'La contraseña no corresponde a tu cuenta.',
  }
  return MESSAGES[code] ?? (code ? 'No pudimos completar la acción. Inténtalo de nuevo.' : apiError(e).message)
}

/** URL a la que vuelven los enlaces de los correos de Firebase (verificar, restablecer, cambiar correo). */
export function actionCodeSettings() {
  const site = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '')
  return { url: `${site}/acceso` }
}
