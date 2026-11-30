import { sql } from 'drizzle-orm'
import { z } from 'zod'

/**
 * GET /api/admin/reports/:type?department=&municipality=&school=&grade=&format=json|csv
 * Reportes descargables (Excel/CSV) o para ver e imprimir (PDF desde el navegador).
 */
const TYPES = ['students', 'schools', 'municipalities', 'departments', 'grades', 'courses', 'tests', 'activity'] as const
type Report = { title: string; columns: string[]; rows: unknown[][] }

export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const type = z.enum(TYPES).parse(getRouterParam(event, 'type'))
  const q = getQuery(event)
  const f = adminFilterSchema.parse(q)
  const format = q.format === 'csv' ? 'csv' : 'json'
  const st = studentsCte(f)
  const since30 = daysAgo(30)
  const m = groupMetrics(since30)
  const n = (v: unknown) => Number(v ?? 0)
  const pct = (a: unknown, b: unknown) => (n(b) ? Math.round((n(a) / n(b)) * 100) : 0)
  let report: Report

  if (type === 'students') {
    const r = await rows<Record<string, unknown>>(sql`WITH ${st} SELECT * FROM st ORDER BY points DESC LIMIT 20000`)
    report = {
      title: 'Estudiantes',
      columns: ['Alias', 'Correo', 'Grado', 'Colegio', 'Municipio', 'Departamento', 'Lecciones', 'Cursos completados', 'Pruebas', 'Puntos', 'Última actividad', 'Estado'],
      rows: r.map((s) => [s.alias, s.email, s.grade ? `${s.grade}.º` : '', s.school_name ?? '', s.municipality_name ?? '', s.department_name ?? '', n(s.lessons), n(s.courses_completed), n(s.attempts), n(s.points), s.last_activity ?? '', s.status]),
    }
  } else if (type === 'schools' || type === 'municipalities' || type === 'departments' || type === 'grades') {
    const group = {
      schools: sql`school_name AS name, MAX(municipality_name) AS extra, ${m} FROM st GROUP BY school_id, school_name`,
      municipalities: sql`municipality_name AS name, MAX(department_name) AS extra, ${m} FROM st GROUP BY municipality_code, municipality_name`,
      departments: sql`department_name AS name, NULL AS extra, ${m} FROM st GROUP BY department_code, department_name`,
      grades: sql`CONCAT(grade, '.º') AS name, NULL AS extra, ${m} FROM st GROUP BY grade`,
    }[type]
    const r = await rows<Record<string, unknown>>(sql`WITH ${st} SELECT ${group} ORDER BY students DESC`)
    const first = { schools: ['Colegio', 'Municipio'], municipalities: ['Municipio', 'Departamento'], departments: ['Departamento'], grades: ['Grado'] }[type]
    report = {
      title: { schools: 'Avance por colegio', municipalities: 'Avance por municipio', departments: 'Avance por departamento', grades: 'Avance por grado' }[type],
      columns: [...first, 'Estudiantes', 'Activos 30 días', '% activos', 'Lecciones', 'Cursos completados', 'Puntos promedio'],
      rows: r.map((g) => [g.name ?? (type === 'schools' ? 'Sin colegio' : 'Sin dato'), ...(first.length > 1 ? [g.extra ?? ''] : []), n(g.students), n(g.active30), `${pct(g.active30, g.students)} %`, n(g.lessons), n(g.courses_completed), n(g.avg_points)]),
    }
  } else if (type === 'courses') {
    const r = await rows<Record<string, unknown>>(sql`
      WITH ${st}
      SELECT c.title, a.name_teen AS area, c.status,
             COUNT(DISTINCT e.user_id) AS enrolled,
             COUNT(DISTINCT cc.user_id) AS completed
      FROM courses c
      JOIN subject_areas a ON a.id = c.area_id
      LEFT JOIN enrollments e ON e.course_id = c.id AND e.user_id IN (SELECT id FROM st)
      LEFT JOIN course_certificates cc ON cc.course_id = c.id AND cc.user_id IN (SELECT id FROM st)
      WHERE c.status <> 'archived'
      GROUP BY c.id, c.title, a.name_teen, c.status
      ORDER BY enrolled DESC, c.title`)
    report = {
      title: 'Avance por curso',
      columns: ['Curso', 'Área', 'Estado', 'Inscritos', 'Completaron', '% de finalización'],
      rows: r.map((c) => [c.title, c.area, COURSE_STATUS_LABELS[c.status as CourseStatus] ?? c.status, n(c.enrolled), n(c.completed), `${pct(c.completed, c.enrolled)} %`]),
    }
  } else if (type === 'tests') {
    const r = await rows<Record<string, unknown>>(sql`
      WITH ${st}
      SELECT a.title, a.type, COUNT(*) AS attempts, COUNT(DISTINCT at.user_id) AS students,
             ROUND(AVG(100 * at.score / NULLIF(at.max_score, 0))) AS avg_pct,
             ROUND(MAX(100 * at.score / NULLIF(at.max_score, 0))) AS best_pct
      FROM assessment_attempts at
      JOIN assessments a ON a.id = at.assessment_id AND a.type IN ('diagnostic', 'mock_exam')
      WHERE at.status = 'submitted' AND at.user_id IN (SELECT id FROM st)
      GROUP BY a.id, a.title, a.type
      ORDER BY attempts DESC`)
    report = {
      title: 'Resultados de simulacros y diagnósticos',
      columns: ['Prueba', 'Tipo', 'Intentos', 'Estudiantes', 'Promedio', 'Mejor resultado'],
      rows: r.map((t) => [t.title, t.type === 'mock_exam' ? 'Simulacro' : 'Diagnóstico', n(t.attempts), n(t.students), `${n(t.avg_pct)} %`, `${n(t.best_pct)} %`]),
    }
  } else {
    const r = await rows<Record<string, unknown>>(sql`
      WITH ${st}
      SELECT ad.activity_date AS day, COUNT(DISTINCT ad.user_id) AS active
      FROM activity_days ad
      WHERE ad.activity_date >= ${since30} AND ad.user_id IN (SELECT id FROM st)
      GROUP BY ad.activity_date ORDER BY ad.activity_date`)
    report = { title: 'Estudiantes activos por día (30 días)', columns: ['Día', 'Estudiantes activos'], rows: r.map((d) => [String(d.day).slice(0, 10), n(d.active)]) }
  }

  if (format === 'csv') {
    await audit(event, 'report.download', 'report', type, `Descargó el reporte «${report.title}» (${report.rows.length} filas)`)
    return sendCsv(event, `reporte-${type}-${colombiaDate()}.csv`, report.columns, report.rows)
  }
  return { ...report, total: report.rows.length, rows: report.rows.slice(0, 500) }
})
