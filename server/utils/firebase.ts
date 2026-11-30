import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { cert, getApps, initializeApp, type App } from 'firebase-admin/app'
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth'

/**
 * Firebase Admin: verifica en el servidor los tokens que emite Firebase Authentication
 * y administra cuentas (borrar, crear cuentas de prueba).
 * - Desarrollo: emulador local (NUXT_FIREBASE_AUTH_EMULATOR_HOST), sin credenciales.
 * - Producción: cuenta de servicio en NUXT_FIREBASE_SERVICE_ACCOUNT (JSON en una línea).
 */
let app: App | undefined

export function firebaseApp() {
  if (app) return app
  const config = useRuntimeConfig()
  const projectId = config.public.firebase.projectId as string
  const emulator = config.firebaseAuthEmulatorHost as string
  if (emulator) {
    // El SDK de Admin detecta el emulador con esta variable de entorno.
    process.env.FIREBASE_AUTH_EMULATOR_HOST = emulator
    app = getApps()[0] ?? initializeApp({ projectId })
    return app
  }
  const file = config.firebaseServiceAccountFile as string
  const raw = (config.firebaseServiceAccount as string) || (file ? readFileSync(resolve(file), 'utf8') : '')
  if (!raw) throw createError({ statusCode: 500, statusMessage: 'Falta configurar Firebase en el servidor (NUXT_FIREBASE_SERVICE_ACCOUNT_FILE).' })
  app = getApps()[0] ?? initializeApp({ credential: cert(JSON.parse(raw)), projectId })
  return app
}

export const firebaseAuth = () => getAuth(firebaseApp())

/**
 * Verifica un ID token de Firebase. Con `maxAgeSeconds`, exige además que la persona haya
 * escrito su contraseña hace poco (para acciones delicadas como eliminar la cuenta).
 */
export async function verifyFirebaseToken(idToken: string, opts: { maxAgeSeconds?: number } = {}): Promise<DecodedIdToken> {
  let decoded: DecodedIdToken
  try {
    decoded = await firebaseAuth().verifyIdToken(idToken, true)
  } catch {
    throw createError({ statusCode: 401, statusMessage: 'Tu sesión de acceso no es válida o venció. Ingresa de nuevo.' })
  }
  if (opts.maxAgeSeconds && Date.now() / 1000 - decoded.auth_time > opts.maxAgeSeconds) {
    throw createError({ statusCode: 401, statusMessage: 'Por seguridad, vuelve a escribir tu contraseña.' })
  }
  if (!decoded.email) throw createError({ statusCode: 400, statusMessage: 'La cuenta no tiene correo electrónico.' })
  return decoded
}

/**
 * Pide a Firebase que envíe su correo de restablecimiento de contraseña (lo usa el administrador).
 * Usa la API pública de Authentication con la clave web del proyecto (o el emulador en desarrollo).
 */
export async function sendFirebasePasswordReset(email: string) {
  const config = useRuntimeConfig()
  const apiKey = config.public.firebase.apiKey as string
  const emulator = config.firebaseAuthEmulatorHost as string
  const base = emulator ? `http://${emulator}/identitytoolkit.googleapis.com` : 'https://identitytoolkit.googleapis.com'
  const continueUrl = `${(config.public.siteUrl as string).replace(/\/$/, '')}/acceso`
  try {
    await $fetch(`${base}/v1/accounts:sendOobCode?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      body: { requestType: 'PASSWORD_RESET', email, continueUrl },
    })
  } catch {
    throw createError({ statusCode: 502, statusMessage: 'Firebase no pudo enviar el correo de restablecimiento. Revisa la configuración del proyecto.' })
  }
}
