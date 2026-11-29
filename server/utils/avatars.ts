import { and, asc, eq } from 'drizzle-orm'
import { alias } from 'drizzle-orm/mysql-core'
import { avatars, badges, profiles, userBadges } from '../database/schema'
import { AVATARS } from '../../shared/utils/gamification'

/** Avatares con su estado para una persona: libres, desbloqueados con insignia o bloqueados. */
export async function avatarsForUser(userId: number) {
  const db = useDb()
  const earned = alias(userBadges, 'earned')
  const rows = await db
    .select({
      id: avatars.id,
      code: avatars.code,
      name: avatars.name,
      isDefault: avatars.isDefault,
      badgeId: avatars.unlockBadgeId,
      badgeName: badges.name,
      badgeDescription: badges.description,
      earnedAt: earned.awardedAt,
    })
    .from(avatars)
    .leftJoin(badges, eq(badges.id, avatars.unlockBadgeId))
    .leftJoin(earned, and(eq(earned.badgeId, avatars.unlockBadgeId), eq(earned.userId, userId)))
    .orderBy(asc(avatars.id))
  return rows.map((r) => ({
    id: r.id,
    code: r.code,
    name: r.name,
    isDefault: r.isDefault,
    unlocked: r.badgeId === null || r.earnedAt !== null,
    badge: r.badgeId ? { name: r.badgeName!, description: r.badgeDescription!, how: AVATARS.find((a) => a.code === r.code)?.how ?? r.badgeDescription! } : null,
  }))
}

/**
 * Devuelve el id del avatar si la persona puede usarlo (libre, desbloqueado o el que ya tiene puesto).
 * Lanza 400 si no existe y 403 si aún está bloqueado.
 */
export async function usableAvatarId(userId: number, code: string) {
  const list = await avatarsForUser(userId)
  const avatar = list.find((a) => a.code === code)
  if (!avatar) throw createError({ statusCode: 400, statusMessage: 'Avatar inválido.' })
  if (!avatar.unlocked) {
    const [current] = await useDb().select({ avatarId: profiles.avatarId }).from(profiles).where(eq(profiles.userId, userId))
    if (current?.avatarId !== avatar.id) {
      throw createError({ statusCode: 403, statusMessage: `Este avatar se desbloquea con la insignia «${avatar.badge?.name}».` })
    }
  }
  return avatar.id
}
