import { sql } from 'drizzle-orm'
import { z } from 'zod'

/** GET /api/admin/users?q=&role=&status=&school=&package=&page= — búsqueda de cuentas por nombre, correo, colegio, rol o paquete. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const query = getQuery(event)
  const f = userFilterSchema.parse(query)
  const { page } = z.object({ page: z.coerce.number().int().min(1).max(10_000).default(1) }).parse(query)
  const PAGE = 50
  const where = userWhere(f)
  const [list, [count]] = await Promise.all([
    rows(sql`
      SELECT u.public_id AS id, u.email, u.status, u.created_at, u.last_login_at, p.alias,
             s.name AS school_name, pk.name AS package_name, pk.public_id AS package_id,
             (SELECT GROUP_CONCAT(r.code ORDER BY r.id) FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = u.id) AS roles,
             (SELECT MAX(se.last_seen_at) FROM sessions se WHERE se.user_id = u.id) AS last_seen_at
      ${USER_FROM}
      WHERE ${where}
      ORDER BY u.created_at DESC
      LIMIT ${PAGE} OFFSET ${(page - 1) * PAGE}`),
    rows<{ n: number }>(sql`SELECT COUNT(*) AS n ${USER_FROM} WHERE ${where}`),
  ])
  return { page, pageSize: PAGE, total: Number(count?.n ?? 0), users: list }
})
