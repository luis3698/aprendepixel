import { sql, type SQL } from 'drizzle-orm'
import { z } from 'zod'

const query = z.object({
  q: z.string().trim().max(80).optional(),
  area: z.enum(['user', 'users', 'package', 'content', 'course', 'certificate', 'push', 'forum', 'request', 'announcement', 'settings', 'report', 'question']).optional(),
  from: z.string().date().optional(),
  to: z.string().date().optional(),
  page: z.coerce.number().int().min(1).max(500).default(1),
  format: z.enum(['json', 'csv']).default('json'),
})

/** GET /api/admin/audit — registro de auditoría con filtros (texto, tipo de acción, fechas) y descarga en CSV. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const f = query.parse(getQuery(event))
  const conds: SQL[] = [sql`1 = 1`]
  if (f.q) {
    const like = `%${f.q.replace(/[\\%_]/g, '\\$&')}%`
    conds.push(sql`(summary LIKE ${like} OR actor_email LIKE ${like} OR entity_id LIKE ${like})`)
  }
  if (f.area) conds.push(sql`action LIKE ${`${f.area}.%`}`)
  // Las fechas se interpretan en hora de Colombia (UTC−5).
  if (f.from) conds.push(sql`created_at >= ${`${f.from} 05:00:00`}`)
  if (f.to) conds.push(sql`created_at < DATE_ADD(${`${f.to} 05:00:00`}, INTERVAL 1 DAY)`)
  const where = sql.join(conds, sql` AND `)
  const limit = f.format === 'csv' ? 10000 : 50
  const items = await rows<{ id: number; created_at: string; actor_email: string | null; action: string; entity_type: string; entity_id: string | null; summary: string }>(sql`
    SELECT id, created_at, actor_email, action, entity_type, entity_id, summary FROM audit_logs
    WHERE ${where} ORDER BY id DESC LIMIT ${limit + 1} OFFSET ${f.format === 'csv' ? 0 : (f.page - 1) * 50}`)
  if (f.format === 'csv') {
    const date = (d: string) => new Date(d).toLocaleString('es-CO', { timeZone: 'America/Bogota' })
    return sendCsv(event, `auditoria-${colombiaDate()}.csv`, ['Fecha', 'Persona', 'Acción', 'Tipo', 'Id', 'Descripción'], items.slice(0, limit).map((r) => [date(r.created_at), r.actor_email ?? '—', r.action, r.entity_type, r.entity_id ?? '', r.summary]))
  }
  return { items: items.slice(0, 50), hasMore: items.length > 50, page: f.page }
})
