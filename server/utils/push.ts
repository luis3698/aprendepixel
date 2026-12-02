import { and, eq, inArray } from 'drizzle-orm'
import { getMessaging } from 'firebase-admin/messaging'
import { z } from 'zod'
import { pushTokens, users } from '../database/schema'

/**
 * Notificaciones push con Firebase Cloud Messaging (FCM).
 * Solo funcionan con el proyecto real de Firebase: con el emulador no hay mensajería, y el envío se omite sin error.
 */
/** `image`: nombre de una imagen de public/notificaciones (trophy, flame, star, book, home, reto). */
/** `celebrated`: la página ya muestra una celebración animada (logros y retos); con el sitio a la vista, el aviso llega en silencio. */
export type PushMessage = { title: string; body: string; link?: string | null; image?: string | null; celebrated?: boolean }
export const PUSH_IMAGE_NAMES = ['trophy', 'flame', 'star', 'book', 'home', 'reto'] as const
const PUSH_IMAGES = new Set<string>(PUSH_IMAGE_NAMES)

/** Enlace interno del sitio (empieza por «/»): así una notificación nunca lleva a otra página web. */
export const pushLinkSchema = z
  .string()
  .trim()
  .max(200)
  .regex(/^\/(?!\/)[\w\-./?=&%#]*$/, 'El enlace debe ser una ruta del sitio, por ejemplo /cursos.')

export function pushAvailable() {
  const config = useRuntimeConfig()
  return !config.firebaseAuthEmulatorHost && !!(config.firebaseServiceAccount || config.firebaseServiceAccountFile)
}

// Errores de FCM que indican que el token ya no sirve (se borra).
const DEAD_TOKEN = new Set(['messaging/registration-token-not-registered', 'messaging/invalid-registration-token', 'messaging/invalid-argument'])

/** Envía la notificación a todos los dispositivos de esos usuarios. Devuelve cuántas llegaron a FCM. */
export async function sendPush(userIds: number[], msg: PushMessage): Promise<{ devices: number; delivered: number; failed: number; skipped: boolean }> {
  if (!userIds.length) return { devices: 0, delivered: 0, failed: 0, skipped: false }
  const db = useDb()
  const tokens: string[] = []
  for (let i = 0; i < userIds.length; i += 1000) {
    // Solo cuentas activas: una cuenta suspendida o pendiente no recibe avisos.
    const part = await db
      .select({ token: pushTokens.token })
      .from(pushTokens)
      .innerJoin(users, eq(users.id, pushTokens.userId))
      .where(and(inArray(pushTokens.userId, userIds.slice(i, i + 1000)), eq(users.status, 'active')))
    tokens.push(...part.map((t) => t.token))
  }
  if (!tokens.length) return { devices: 0, delivered: 0, failed: 0, skipped: false }
  if (!pushAvailable()) {
    console.warn(`[push] Firebase Cloud Messaging no está configurado; se omitió el envío a ${tokens.length} dispositivo(s).`)
    return { devices: tokens.length, delivered: 0, failed: 0, skipped: true }
  }

  const site = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '')
  const link = msg.link || '/perfil'
  const messaging = getMessaging(firebaseApp())
  let delivered = 0
  let failed = 0
  const dead: string[] = []
  // FCM acepta hasta 500 tokens por envío.
  for (let i = 0; i < tokens.length; i += 500) {
    const batch = tokens.slice(i, i + 500)
    const res = await messaging.sendEachForMulticast({
      tokens: batch,
      // Solo «data»: el service worker propio (public/firebase-messaging-sw.js) arma la notificación.
      data: { title: msg.title, body: msg.body, link, ...(msg.image && PUSH_IMAGES.has(msg.image) ? { image: msg.image } : {}), ...(msg.celebrated ? { celebrated: '1' } : {}) },
      webpush: { headers: { Urgency: 'normal', TTL: String(60 * 60 * 24 * 3) }, fcmOptions: { link: `${site}${link}` } },
    })
    delivered += res.successCount
    failed += res.failureCount
    res.responses.forEach((r, j) => {
      if (!r.success && r.error && DEAD_TOKEN.has(r.error.code)) dead.push(batch[j]!)
    })
  }
  if (dead.length) await db.delete(pushTokens).where(inArray(pushTokens.token, dead))
  return { devices: tokens.length, delivered, failed, skipped: false }
}

/** Igual que sendPush, pero nunca interrumpe la acción principal si FCM falla. */
export function notifyInBackground(userIds: number[], msg: PushMessage) {
  sendPush(userIds, msg).catch((e) => console.error('[push] Error al enviar:', e instanceof Error ? e.message : e))
}
