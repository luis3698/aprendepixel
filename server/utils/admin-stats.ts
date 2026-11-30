import { sql, type SQL } from 'drizzle-orm'
import { z } from 'zod'

/**
 * Consultas del panel de administración (tablero por alumnos, colegios, municipios y departamentos).
 * Todas parten de la misma población: cuentas de estudiante no eliminadas, con filtros opcionales.
 * El municipio de un estudiante es el de su perfil o, si no lo tiene, el de su colegio.
 */
export const adminFilterSchema = z.object({
  department: z.string().regex(/^\d{2}$/).optional(),
  municipality: z.string().regex(/^\d{5}$/).optional(),
  school: z.coerce.number().int().positive().optional(),
  grade: z.coerce.number().int().min(1).max(11).optional(),
})
export type AdminFilter = z.infer<typeof adminFilterSchema>

/** CTE «st»: estudiantes filtrados con su ubicación y métricas por persona. */
export function studentsCte(f: AdminFilter): SQL {
  const conds: SQL[] = [sql`u.status <> 'deleted'`]
  if (f.department) conds.push(sql`d.dane_code = ${f.department}`)
  if (f.municipality) conds.push(sql`m.dane_code = ${f.municipality}`)
  if (f.school) conds.push(sql`p.school_id = ${f.school}`)
  if (f.grade) conds.push(sql`g.number = ${f.grade}`)
  return sql`
    st AS (
      SELECT u.id, u.email, u.status, u.created_at, p.alias, g.number AS grade, p.school_id, sc.name AS school_name,
             m.dane_code AS municipality_code, m.name AS municipality_name, d.dane_code AS department_code, d.name AS department_name,
             (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.user_id = u.id AND lp.status = 'completed') AS lessons,
             (SELECT COUNT(*) FROM course_certificates cc WHERE cc.user_id = u.id) AS courses_completed,
             (SELECT COALESCE(SUM(pl.points), 0) FROM point_ledger pl WHERE pl.user_id = u.id) AS points,
             (SELECT MAX(ad.activity_date) FROM activity_days ad WHERE ad.user_id = u.id) AS last_activity,
             (SELECT COUNT(*) FROM assessment_attempts aa WHERE aa.user_id = u.id AND aa.status = 'submitted') AS attempts
      FROM users u
      JOIN user_roles ur ON ur.user_id = u.id
      JOIN roles r ON r.id = ur.role_id AND r.code = 'student'
      JOIN profiles p ON p.user_id = u.id
      LEFT JOIN grades g ON g.id = p.grade_id
      LEFT JOIN schools sc ON sc.id = p.school_id
      LEFT JOIN municipalities m ON m.id = COALESCE(p.municipality_id, sc.municipality_id)
      LEFT JOIN departments d ON d.id = m.department_id
      WHERE ${sql.join(conds, sql` AND `)}
    )`
}

/** Fecha (YYYY-MM-DD, hora de Colombia) de hace N días, para «activos en los últimos N días». */
export function daysAgo(n: number) {
  return new Date(Date.now() - 5 * 3_600_000 - n * 86_400_000).toISOString().slice(0, 10)
}

/** Ejecuta una consulta cruda y devuelve sus filas. */
export async function rows<T>(query: SQL): Promise<T[]> {
  const [result] = (await useDb().execute(query)) as unknown as [T[]]
  return result
}

/** Métricas agregadas comunes a cada agrupación. */
export function groupMetrics(since30: string) {
  return sql`COUNT(*) AS students,
    SUM(last_activity >= ${since30}) AS active30,
    SUM(lessons) AS lessons,
    SUM(courses_completed) AS courses_completed,
    ROUND(AVG(points)) AS avg_points`
}
