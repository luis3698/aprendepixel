import { sql } from 'drizzle-orm'

/** GET /api/admin/packages — paquetes de cuentas con su colegio y cuántas cuentas tienen. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const packages = await rows(sql`
    SELECT p.public_id AS id, p.name, p.code, p.max_accounts, p.expires_at, p.status, p.created_at,
           s.id AS school_id, s.name AS school_name, m.name AS municipality,
           (SELECT COUNT(*) FROM profiles pr WHERE pr.package_id = p.id) AS accounts,
           (SELECT COUNT(*) FROM profiles pr JOIN users u ON u.id = pr.user_id WHERE pr.package_id = p.id AND u.status = 'suspended') AS suspended
    FROM account_packages p
    LEFT JOIN schools s ON s.id = p.school_id
    LEFT JOIN municipalities m ON m.id = s.municipality_id
    ORDER BY p.created_at DESC`)
  return { packages }
})
