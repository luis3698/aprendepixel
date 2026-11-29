import type { H3Event } from 'h3'
import { randomInt } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { roles, userRoles } from '../database/schema'

export type RoleCode = (typeof roles.code.enumValues)[number]

export async function getUserRoles(userId: number): Promise<RoleCode[]> {
  const rows = await useDb().select({ code: roles.code }).from(userRoles).innerJoin(roles, eq(roles.id, userRoles.roleId)).where(eq(userRoles.userId, userId))
  return rows.map((r) => r.code)
}

/** Exige sesión activa y el rol indicado (403 si no lo tiene). */
export async function requireRole(event: H3Event, role: RoleCode) {
  const user = await requireUser(event)
  const list = await getUserRoles(user.id)
  if (!list.includes(role)) throw createError({ statusCode: 403, statusMessage: 'No tienes permiso para esta sección.' })
  return user
}

/** Código aleatorio criptográficamente seguro con el alfabeto sin caracteres ambiguos. */
export function generateCode(length = 8) {
  let out = ''
  for (let i = 0; i < length; i++) out += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]
  return out
}
