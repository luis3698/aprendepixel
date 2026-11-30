import { eq, sql, type SQL } from 'drizzle-orm'
import { users } from '../database/schema'
import { z } from 'zod'

/**
 * Filtros de búsqueda de cuentas del sitio de administración (se reutilizan en el listado y en las acciones en bloque).
 * El colegio de una cuenta es el de su perfil o el de su paquete.
 */
export const userFilterSchema = z.object({
  q: z.string().trim().max(80).optional(),
  role: z.enum(['student', 'teacher', 'guardian', 'editor', 'admin']).optional(),
  status: z.enum(['pending', 'active', 'suspended']).optional(),
  school: z.coerce.number().int().positive().optional(),
  package: z.string().length(26).optional(),
})
export type UserFilter = z.infer<typeof userFilterSchema>

/** Condición WHERE sobre u (users), p (profiles), pk (account_packages), s (colegio). */
export function userWhere(f: UserFilter): SQL {
  const conds: SQL[] = [sql`u.status <> 'deleted'`]
  if (f.q) {
    // Nombre visible (alias), correo o nombre del colegio. Los comodines del texto se escapan.
    const like = `%${f.q.replace(/[\\%_]/g, '\\$&')}%`
    conds.push(sql`(p.alias LIKE ${like} OR u.email LIKE ${like} OR s.name LIKE ${like})`)
  }
  if (f.status) conds.push(sql`u.status = ${f.status}`)
  if (f.role) conds.push(sql`EXISTS (SELECT 1 FROM user_roles ur2 JOIN roles r2 ON r2.id = ur2.role_id WHERE ur2.user_id = u.id AND r2.code = ${f.role})`)
  if (f.school) conds.push(sql`(p.school_id = ${f.school} OR pk.school_id = ${f.school})`)
  if (f.package) conds.push(sql`pk.public_id = ${f.package}`)
  return sql.join(conds, sql` AND `)
}

export const USER_FROM = sql`
  FROM users u
  LEFT JOIN profiles p ON p.user_id = u.id
  LEFT JOIN account_packages pk ON pk.id = p.package_id
  LEFT JOIN schools s ON s.id = COALESCE(p.school_id, pk.school_id)`

/** Elimina la cuenta en Firebase (si existe) y todos sus datos locales (cascada). */
export async function deleteAccountCompletely(userId: number, firebaseUid: string) {
  if (!firebaseUid.startsWith('demo-sin-acceso')) {
    try {
      await firebaseAuth().deleteUser(firebaseUid)
    } catch (e: any) {
      if (e?.code !== 'auth/user-not-found') throw createError({ statusCode: 502, statusMessage: 'Firebase no pudo eliminar la cuenta. Intenta de nuevo.' })
    }
  }
  await useDb().delete(users).where(eq(users.id, userId))
}

/** Bloquea (o reactiva) una cuenta: estado local, sesiones cerradas y cuenta deshabilitada en Firebase. */
export async function setAccountSuspended(userId: number, firebaseUid: string, suspended: boolean) {
  // Al reactivar, una cuenta que nunca verificó su correo vuelve a «pendiente», no a «activa».
  const [u] = await useDb().select({ verifiedAt: users.emailVerifiedAt }).from(users).where(eq(users.id, userId))
  const status = suspended ? 'suspended' : u?.verifiedAt ? 'active' : 'pending'
  await useDb().update(users).set({ status }).where(eq(users.id, userId))
  if (suspended) await revokeAllSessions(userId)
  if (!firebaseUid.startsWith('demo-sin-acceso')) {
    await firebaseAuth().updateUser(firebaseUid, { disabled: suspended }).catch(() => {})
  }
}
