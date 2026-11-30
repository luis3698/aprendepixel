import { sql } from 'drizzle-orm'
import { z } from 'zod'

const body = z.object({
  action: z.enum(['suspend', 'activate', 'delete']),
  /** Cuentas elegidas una por una (ids públicos) o, si no se dan, todas las que cumplan los filtros. */
  ids: z.array(z.string().length(26)).max(500).optional(),
  filter: userFilterSchema.default({}),
  /** true = solo cuenta cuántas cuentas se afectarían (para confirmar antes). */
  dryRun: z.boolean().default(true),
  confirm: z.string().optional(),
})

/**
 * POST /api/admin/users/bulk — bloquear, reactivar o eliminar cuentas en bloque: por colegio, por paquete
 * o una selección. Nunca afecta a administradores ni a quien ejecuta la acción. Primero se hace un conteo
 * (dryRun) y para aplicarlo hay que confirmar escribiendo la acción.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  if (!data.ids?.length && !data.filter.school && !data.filter.package) {
    throw createError({ statusCode: 400, message: 'Elige cuentas o filtra por colegio o paquete antes de una acción en bloque.' })
  }
  const conds = [userWhere(data.filter), sql`u.id <> ${admin.id}`]
  // Se excluyen las cuentas con rol de administrador.
  conds.push(sql`NOT EXISTS (SELECT 1 FROM user_roles ura JOIN roles ra ON ra.id = ura.role_id WHERE ura.user_id = u.id AND ra.code = 'admin')`)
  if (data.ids?.length) conds.push(sql`u.public_id IN (${sql.join(data.ids.map((id) => sql`${id}`), sql`, `)})`)
  if (data.action === 'suspend') conds.push(sql`u.status IN ('active', 'pending')`)
  if (data.action === 'activate') conds.push(sql`u.status = 'suspended'`)
  const targets = await rows<{ id: number; firebase_uid: string }>(sql`SELECT u.id, u.firebase_uid ${USER_FROM} WHERE ${sql.join(conds, sql` AND `)} LIMIT 5000`)

  if (data.dryRun) return { count: targets.length }
  const word = { suspend: 'BLOQUEAR', activate: 'REACTIVAR', delete: 'ELIMINAR' }[data.action]
  if (data.confirm?.trim().toUpperCase() !== word) throw createError({ statusCode: 400, message: `Escribe ${word} para confirmar.` })

  let done = 0
  for (const t of targets) {
    if (data.action === 'delete') await deleteAccountCompletely(t.id, t.firebase_uid)
    else await setAccountSuspended(t.id, t.firebase_uid, data.action === 'suspend')
    done++
  }
  await audit(event, `users.bulk_${data.action}`, 'user', null, `Acción en bloque «${word}» sobre ${done} cuenta(s)${data.filter.school ? ` del colegio ${data.filter.school}` : ''}${data.filter.package ? ` del paquete ${data.filter.package}` : ''}`)
  return { count: done }
})
