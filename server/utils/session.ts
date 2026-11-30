import type { H3Event } from 'h3'
import { and, eq, gt, isNull, lt, or } from 'drizzle-orm'
import { dailyActiveUsers, profiles, pushTokens, sessions, users } from '../database/schema'

export const SESSION_COOKIE = 'ap_session'
const SESSION_DAYS = 30

export type SessionUser = {
  id: number
  publicId: string
  email: string
  status: 'pending' | 'active' | 'suspended' | 'deleted'
  emailVerified: boolean
  sessionId: number
}

/** Crea una sesión: token aleatorio en cookie HttpOnly; en BD solo su hash. */
export async function createSession(event: H3Event, userId: number) {
  const token = randomToken()
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000)
  const ip = clientIp(event)
  await useDb()
    .insert(sessions)
    .values({
      userId,
      tokenHash: sha256(token),
      ipHash: ip ? sha256(ip) : null,
      userAgent: getRequestHeader(event, 'user-agent')?.slice(0, 255) ?? null,
      expiresAt,
    })
  setCookie(event, SESSION_COOKIE, token, {
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
}

/** Devuelve el usuario de la sesión actual o null. Cachea el resultado en el contexto de la petición. */
export async function getSessionUser(event: H3Event): Promise<SessionUser | null> {
  if (event.context.user !== undefined) return event.context.user
  const token = getCookie(event, SESSION_COOKIE)
  let user: SessionUser | null = null
  if (token) {
    const [row] = await useDb()
      .select({
        id: users.id,
        publicId: users.publicId,
        email: users.email,
        status: users.status,
        emailVerifiedAt: users.emailVerifiedAt,
        sessionId: sessions.id,
      })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(and(eq(sessions.tokenHash, sha256(token)), gt(sessions.expiresAt, new Date()), isNull(sessions.revokedAt)))
      .limit(1)
    if (row && row.status !== 'deleted' && row.status !== 'suspended') {
      user = { ...row, emailVerified: !!row.emailVerifiedAt }
      await touchSession(row.sessionId, row.id)
    }
  }
  event.context.user = user
  return user
}

/** Exige sesión. Con `verified: true`, exige además correo verificado (cuenta activa). */
export async function requireUser(event: H3Event, opts: { verified?: boolean } = { verified: true }) {
  const user = await getSessionUser(event)
  if (!user) throw createError({ statusCode: 401, statusMessage: 'Debes iniciar sesión.' })
  if (opts.verified !== false && user.status !== 'active') {
    throw createError({ statusCode: 403, statusMessage: 'Primero verifica tu correo electrónico.' })
  }
  return user
}

export async function revokeCurrentSession(event: H3Event) {
  const user = await getSessionUser(event)
  if (user) await useDb().update(sessions).set({ revokedAt: new Date() }).where(eq(sessions.id, user.sessionId))
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
  event.context.user = null
}

/** Cierra todas las sesiones de un usuario (p. ej. tras cambiar la contraseña). */
export async function revokeAllSessions(userId: number) {
  await useDb()
    .update(sessions)
    .set({ revokedAt: new Date() })
    .where(and(eq(sessions.userId, userId), isNull(sessions.revokedAt)))
  // Sin sesiones abiertas, sus dispositivos tampoco reciben notificaciones (se registran de nuevo al entrar y activarlas).
  await useDb().delete(pushTokens).where(eq(pushTokens.userId, userId))
}

/** Perfil mínimo para la interfaz (nunca incluye el hash ni datos de otros). */
export async function getProfileSummary(userId: number) {
  const [p] = await useDb().select().from(profiles).where(eq(profiles.userId, userId)).limit(1)
  return p ?? null
}

declare module 'h3' {
  interface H3EventContext {
    user?: SessionUser | null
  }
}

/**
 * Marca actividad de la sesión (como máximo una vez por minuto) y registra a la persona como activa hoy.
 * Alimenta «conectados ahora» y los activos diarios del tablero de administración.
 */
async function touchSession(sessionId: number, userId: number) {
  const db = useDb()
  const [res] = await db
    .update(sessions)
    .set({ lastSeenAt: new Date() })
    .where(and(eq(sessions.id, sessionId), or(isNull(sessions.lastSeenAt), lt(sessions.lastSeenAt, new Date(Date.now() - 60_000)))))
  if (res.affectedRows) {
    await db.insert(dailyActiveUsers).values({ activityDate: colombiaDate(), userId }).onDuplicateKeyUpdate({ set: { userId } })
  }
}
