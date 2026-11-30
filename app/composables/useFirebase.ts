import { getApps, initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'

/**
 * Firebase Authentication en el navegador (solo cliente).
 * En desarrollo se conecta al emulador local; en producción, al proyecto real.
 */
let auth: Auth | undefined

export function useFirebaseAuth(): Auth {
  if (import.meta.server) throw new Error('Firebase Auth solo se usa en el navegador.')
  if (auth) return auth
  const cfg = useRuntimeConfig().public.firebase as { apiKey: string; authDomain: string; projectId: string; messagingSenderId: string; appId: string; authEmulatorUrl: string }
  const app =
    getApps()[0] ??
    initializeApp({ apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId, messagingSenderId: cfg.messagingSenderId || undefined, appId: cfg.appId || undefined })
  auth = getAuth(app)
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
