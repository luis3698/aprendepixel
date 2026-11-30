import { sql } from 'drizzle-orm'

/**
 * GET /api/admin/stats?department=&municipality=&school=&grade=
 * Tablero general: totales y desgloses por departamento, municipio, colegio, grado y curso.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const f = adminFilterSchema.parse(getQuery(event))
  const st = studentsCte(f)
  const since7 = daysAgo(7)
  const since30 = daysAgo(30)
  const m = groupMetrics(since30)

  const [totals] = await rows<Record<string, number>>(sql`
    WITH ${st}
    SELECT COUNT(*) AS students,
           SUM(last_activity >= ${since7}) AS active7,
           SUM(last_activity >= ${since30}) AS active30,
           SUM(status = 'pending') AS pending,
           SUM(lessons) AS lessons,
           SUM(courses_completed) AS courses_completed,
           SUM(attempts) AS attempts,
           ROUND(AVG(points)) AS avg_points
    FROM st`)

  const [byDepartment, byMunicipality, bySchool, byGrade, roleCounts, content] = await Promise.all([
    rows(sql`WITH ${st} SELECT department_code AS code, department_name AS name, ${m} FROM st GROUP BY department_code, department_name ORDER BY students DESC`),
    rows(sql`WITH ${st} SELECT municipality_code AS code, municipality_name AS name, department_name AS department, ${m} FROM st GROUP BY municipality_code, municipality_name, department_name ORDER BY students DESC LIMIT 50`),
    rows(sql`WITH ${st} SELECT school_id AS id, school_name AS name, MAX(municipality_name) AS municipality, ${m} FROM st GROUP BY school_id, school_name ORDER BY students DESC LIMIT 50`),
    rows(sql`WITH ${st} SELECT grade, ${m} FROM st GROUP BY grade ORDER BY grade`),
    rows(sql`SELECT r.code, COUNT(*) AS n FROM user_roles ur JOIN roles r ON r.id = ur.role_id JOIN users u ON u.id = ur.user_id AND u.status <> 'deleted' GROUP BY r.code`),
    rows(sql`
      SELECT (SELECT COUNT(*) FROM courses WHERE status = 'published') AS published,
             (SELECT COUNT(*) FROM courses WHERE status IN ('draft', 'review')) AS in_progress,
             (SELECT COUNT(*) FROM assessments WHERE course_id IS NULL) AS tests,
             (SELECT COUNT(*) FROM learning_paths) AS paths,
             (SELECT COUNT(*) FROM question_reports WHERE status = 'open') AS open_reports,
             (SELECT COUNT(*) FROM class_groups WHERE archived_at IS NULL) AS groups_active`),
  ])

  // Avance por curso de la población filtrada.
  const byCourse = await rows(sql`
    WITH ${st}
    SELECT c.slug, c.title, c.status,
           COUNT(DISTINCT e.user_id) AS enrolled,
           COUNT(DISTINCT cc.user_id) AS completed
    FROM courses c
    LEFT JOIN enrollments e ON e.course_id = c.id AND e.user_id IN (SELECT id FROM st)
    LEFT JOIN course_certificates cc ON cc.course_id = c.id AND cc.user_id IN (SELECT id FROM st)
    GROUP BY c.id, c.slug, c.title, c.status
    ORDER BY enrolled DESC, c.title`)

  return { totals, roles: roleCounts, content: content[0], byDepartment, byMunicipality, bySchool, byGrade, byCourse }
})
