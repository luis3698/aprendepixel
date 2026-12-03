import { sql } from 'drizzle-orm'

/**
 * GET /api/admin/map?grade= — datos por departamento para el mapa de Colombia del tablero:
 * estudiantes, activos en 30 días, lecciones completadas, puntos promedio y % de aciertos (últimos 30 días).
 * Solo agregados: nunca datos de una persona.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const f = adminFilterSchema.parse(getQuery(event))
  const st = studentsCte({ grade: f.grade })
  const since30 = daysAgo(30)
  const desde = new Date(Date.now() - 30 * 86_400_000)

  const [departamentos, metricas, aciertos, sinUbicacion] = await Promise.all([
    rows<{ code: string; name: string }>(sql`SELECT dane_code AS code, name FROM departments ORDER BY dane_code`),
    rows<{ code: string; students: number; active30: number; lessons: number; avg_points: number }>(sql`
      WITH ${st} SELECT department_code AS code, ${groupMetrics(since30)} FROM st WHERE department_code IS NOT NULL GROUP BY department_code`),
    rows<{ code: string; correct: number; total: number }>(sql`
      WITH ${st}
      SELECT st.department_code AS code, SUM(x.is_correct) AS correct, COUNT(*) AS total
      FROM st JOIN (
        SELECT at.user_id, aa.is_correct FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id WHERE aa.answered_at >= ${desde}
        UNION ALL
        SELECT ad.user_id, ad.is_correct FROM adaptive_answers ad WHERE ad.answered_at >= ${desde}
      ) x ON x.user_id = st.id
      WHERE st.department_code IS NOT NULL GROUP BY st.department_code`),
    rows<{ n: number }>(sql`WITH ${st} SELECT COUNT(*) AS n FROM st WHERE department_code IS NULL`),
  ])

  return {
    sinUbicacion: Number(sinUbicacion[0]?.n ?? 0),
    departamentos: departamentos.map((d) => {
      const m = metricas.find((x) => x.code === d.code)
      const a = aciertos.find((x) => x.code === d.code)
      return {
        code: d.code,
        name: d.name,
        students: Number(m?.students ?? 0),
        active30: Number(m?.active30 ?? 0),
        lessons: Number(m?.lessons ?? 0),
        avgPoints: Number(m?.avg_points ?? 0),
        accuracy: a && Number(a.total) >= 10 ? Math.round((Number(a.correct) / Number(a.total)) * 100) : null,
      }
    }),
  }
})
