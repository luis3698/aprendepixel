import { sql } from 'drizzle-orm'

/**
 * GET /api/admin/live — métricas para el tablero en tiempo real (se consulta cada pocos segundos):
 * conectados ahora (por rol), activos por día de los últimos 30 días, activos de la semana por rol y por colegio,
 * y registros nuevos por día.
 * Activo = sesión con movimiento ese día (daily_active_users) o actividad de aprendizaje registrada (activity_days).
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const since30 = daysAgo(29)
  const since7 = daysAgo(6)
  // Actividad unificada: sesiones con movimiento + días de aprendizaje.
  const ACT = sql`(SELECT activity_date, user_id FROM daily_active_users UNION SELECT activity_date, user_id FROM activity_days)`
  // Rol principal de cada cuenta (el de mayor jerarquía).
  const MAIN_ROLE = sql`(SELECT r.code FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = a.user_id
      ORDER BY FIELD(r.code, 'admin', 'editor', 'teacher', 'guardian', 'student') LIMIT 1)`

  const [onlineByRole, daily, weekByRole, weekBySchool, signups, [totals]] = await Promise.all([
    rows<{ role: string; n: number }>(sql`
      SELECT ${MAIN_ROLE} AS role, COUNT(*) AS n
      FROM (SELECT DISTINCT user_id FROM sessions WHERE revoked_at IS NULL AND expires_at > NOW(3) AND last_seen_at > NOW(3) - INTERVAL 5 MINUTE) a
      GROUP BY role`),
    rows<{ day: string; role: string; n: number }>(sql`
      SELECT DATE_FORMAT(a.activity_date, '%Y-%m-%d') AS day, ${MAIN_ROLE} AS role, COUNT(DISTINCT a.user_id) AS n
      FROM ${ACT} a JOIN users u ON u.id = a.user_id AND u.status <> 'deleted'
      WHERE a.activity_date >= ${since30}
      GROUP BY day, role ORDER BY day`),
    rows<{ role: string; n: number }>(sql`
      SELECT ${MAIN_ROLE} AS role, COUNT(DISTINCT a.user_id) AS n
      FROM ${ACT} a JOIN users u ON u.id = a.user_id AND u.status <> 'deleted'
      WHERE a.activity_date >= ${since7}
      GROUP BY role`),
    rows<{ school: string; n: number }>(sql`
      SELECT COALESCE(s.name, 'Sin colegio') AS school, COUNT(DISTINCT a.user_id) AS n
      FROM ${ACT} a
      JOIN users u ON u.id = a.user_id AND u.status <> 'deleted'
      LEFT JOIN profiles p ON p.user_id = a.user_id
      LEFT JOIN account_packages pk ON pk.id = p.package_id
      LEFT JOIN schools s ON s.id = COALESCE(p.school_id, pk.school_id)
      WHERE a.activity_date >= ${since7}
      GROUP BY school ORDER BY n DESC LIMIT 8`),
    rows<{ day: string; n: number }>(sql`
      SELECT DATE_FORMAT(created_at - INTERVAL 5 HOUR, '%Y-%m-%d') AS day, COUNT(*) AS n
      FROM users WHERE status <> 'deleted' AND created_at >= ${since30}
      GROUP BY day ORDER BY day`),
    rows<{ today: number; week: number; month: number; online: number }>(sql`
      SELECT (SELECT COUNT(DISTINCT user_id) FROM ${ACT} t WHERE t.activity_date = ${daysAgo(0)}) AS today,
             (SELECT COUNT(DISTINCT user_id) FROM ${ACT} t WHERE t.activity_date >= ${since7}) AS week,
             (SELECT COUNT(DISTINCT user_id) FROM ${ACT} t WHERE t.activity_date >= ${since30}) AS month,
             (SELECT COUNT(DISTINCT user_id) FROM sessions WHERE revoked_at IS NULL AND expires_at > NOW(3) AND last_seen_at > NOW(3) - INTERVAL 5 MINUTE) AS online`),
  ])

  // Serie de 30 días completa (también los días sin actividad).
  const days = Array.from({ length: 30 }, (_, i) => daysAgo(29 - i))
  return {
    at: new Date().toISOString(),
    totals: { today: Number(totals?.today ?? 0), week: Number(totals?.week ?? 0), month: Number(totals?.month ?? 0), online: Number(totals?.online ?? 0) },
    onlineByRole: onlineByRole.map((r) => ({ role: r.role ?? 'sin rol', n: Number(r.n) })),
    days,
    daily: daily.map((d) => ({ day: d.day, role: d.role ?? 'sin rol', n: Number(d.n) })),
    weekByRole: weekByRole.map((r) => ({ role: r.role ?? 'sin rol', n: Number(r.n) })),
    weekBySchool: weekBySchool.map((s) => ({ school: s.school, n: Number(s.n) })),
    signups: signups.map((s) => ({ day: s.day, n: Number(s.n) })),
  }
})
