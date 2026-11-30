import type { H3Event } from 'h3'
import { and, eq } from 'drizzle-orm'
import { authRateLimits } from '../database/schema'

type Action = (typeof authRateLimits.action.enumValues)[number]

const LIMITS: Record<Action, { max: number; windowMin: number; blockMin: number }> = {
  check_email: { max: 30, windowMin: 15, blockMin: 15 },
  // Las contraseñas las valida Firebase (que tiene su propio bloqueo); aquí se limita abrir sesiones por IP.
  login: { max: 20, windowMin: 15, blockMin: 15 },
  register: { max: 5, windowMin: 60, blockMin: 60 },
  // Sin uso desde que Firebase maneja recuperación y verificación (se conservan por compatibilidad del ENUM).
  password_reset: { max: 5, windowMin: 60, blockMin: 60 },
  verify_resend: { max: 4, windowMin: 60, blockMin: 60 },
  // Códigos de grupo y de acudiente: evita adivinarlos por fuerza bruta.
  join_code: { max: 10, windowMin: 15, blockMin: 30 },
  guardian_code: { max: 8, windowMin: 15, blockMin: 30 },
  // Reportes de errores en preguntas: evita llenar la cola con spam.
  question_report: { max: 10, windowMin: 60, blockMin: 60 },
}

/**
 * IP del cliente. X-Forwarded-For solo se usa si se configuró un proxy de confianza;
 * si no, cualquiera podría falsificarlo para evadir los límites.
 */
export function clientIp(event: H3Event) {
  return getRequestIP(event, { xForwardedFor: Boolean(useRuntimeConfig(event).trustProxy) })
}

/**
 * Cuenta un intento para la acción y la clave dada (IP y/o correo, guardados como hash).
 * Lanza 429 si se supera el límite. Usa SELECT … FOR UPDATE para ser seguro con peticiones concurrentes.
 */
export async function assertRateLimit(event: H3Event, action: Action, ...keyParts: string[]) {
  const ip = clientIp(event) ?? 'unknown'
  await countAttempt(action, sha256([action, ip, ...keyParts].join('|')))
}

/**
 * Límite para acciones con sesión iniciada: la clave es solo la cuenta (y un ámbito opcional), sin la IP,
 * para que cambiar de IP o falsificar X-Forwarded-For no reinicie el contador.
 */
export async function assertUserRateLimit(action: Action, userId: number, scope = '') {
  await countAttempt(action, sha256([action, 'user', String(userId), scope].join('|')))
}

async function countAttempt(action: Action, keyHash: string) {
  const { max, windowMin, blockMin } = LIMITS[action]
  const now = new Date()

  await useDb().transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(authRateLimits)
      .where(and(eq(authRateLimits.keyHash, keyHash), eq(authRateLimits.action, action)))
      .for('update')

    if (!row) {
      await tx.insert(authRateLimits).values({ keyHash, action, attempts: 1, windowStart: now })
      return
    }
    if (row.blockedUntil && row.blockedUntil > now) {
      throw createError({ statusCode: 429, statusMessage: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.' })
    }
    const windowExpired = now.getTime() - row.windowStart.getTime() > windowMin * 60_000
    const attempts = windowExpired ? 1 : row.attempts + 1
    const blockedUntil = attempts > max ? minutesFromNow(blockMin) : null
    await tx
      .update(authRateLimits)
      .set({ attempts, windowStart: windowExpired ? now : row.windowStart, blockedUntil })
      .where(eq(authRateLimits.id, row.id))
    if (blockedUntil) {
      throw createError({ statusCode: 429, statusMessage: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.' })
    }
  })
}
