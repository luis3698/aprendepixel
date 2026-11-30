import { sql } from 'drizzle-orm'
import { z } from 'zod'

/** GET /api/admin/users?q=&role=&status=&page= — todas las cuentas con sus roles. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { q, role, status, page } = z
    .object({
      q: z.string().trim().max(80).optional(),
      role: z.enum(['student', 'teacher', 'guardian', 'editor', 'admin']).optional(),
      status: z.enum(['pending', 'active', 'suspended']).optional(),
      page: z.coerce.number().int().min(1).max(10_000).default(1),
    })
    .parse(getQuery(event))
  const PAGE = 50
  const conds = [sql`u.status <> 'deleted'`]
  if (q) conds.push(sql`(p.alias LIKE ${`%${q}%`} OR u.email LIKE ${`%${q}%`})`)
  if (status) conds.push(sql`u.status = ${status}`)
  if (role) conds.push(sql`EXISTS (SELECT 1 FROM user_roles ur2 JOIN roles r2 ON r2.id = ur2.role_id WHERE ur2.user_id = u.id AND r2.code = ${role})`)
  const where = sql.join(conds, sql` AND `)
  const [list, [count]] = await Promise.all([
    rows(sql`
      SELECT u.public_id AS id, u.email, u.status, u.created_at, u.last_login_at, p.alias,
             (SELECT GROUP_CONCAT(r.code ORDER BY r.id) FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = u.id) AS roles
      FROM users u LEFT JOIN profiles p ON p.user_id = u.id
      WHERE ${where}
      ORDER BY u.created_at DESC
      LIMIT ${PAGE} OFFSET ${(page - 1) * PAGE}`),
    rows<{ n: number }>(sql`SELECT COUNT(*) AS n FROM users u LEFT JOIN profiles p ON p.user_id = u.id WHERE ${where}`),
  ])
  return { page, pageSize: PAGE, total: Number(count?.n ?? 0), users: list }
})
