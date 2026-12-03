import { sql } from 'drizzle-orm'
import type { Dominio } from '../../shared/utils/mastery'

/**
 * Aciertos y respuestas por competencia de varios estudiantes. Junta las respuestas de pruebas de cursos,
 * simulacros y diagnósticos (attempt_answers) con las de la práctica adaptativa (adaptive_answers).
 * Solo cuenta preguntas con competencia. Devuelve: userId → código de competencia → { correct, total }.
 */
export async function dominioPorCompetencia(userIds: number[]): Promise<Map<number, Record<string, Dominio>>> {
  const out = new Map<number, Record<string, Dominio>>(userIds.map((u) => [u, {}]))
  if (!userIds.length) return out
  const ids = sql.join(userIds.map((u) => sql`${u}`), sql`, `)
  const filas = await rows<{ user_id: number; code: string; correct: number; total: number }>(sql`
    SELECT x.user_id, c.code, SUM(x.is_correct) AS correct, COUNT(*) AS total
    FROM (
      SELECT at.user_id, aa.question_id, aa.is_correct
      FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id
      WHERE at.user_id IN (${ids})
      UNION ALL
      SELECT ad.user_id, ad.question_id, ad.is_correct FROM adaptive_answers ad WHERE ad.user_id IN (${ids})
    ) x
    JOIN questions q ON q.id = x.question_id
    JOIN competencies c ON c.id = q.competency_id
    GROUP BY x.user_id, c.code`)
  for (const f of filas) {
    const m = out.get(Number(f.user_id))
    if (m) m[f.code] = { correct: Number(f.correct), total: Number(f.total) }
  }
  return out
}

/** Competencias en el orden de las áreas (Lectura, Matemáticas, Sociales, Ciencias, Inglés). */
export async function listaCompetencias() {
  return rows<{ code: string; name: string; area: string; areaName: string }>(sql`
    SELECT c.code, c.name, a.code AS area, a.name_teen AS areaName
    FROM competencies c JOIN subject_areas a ON a.id = c.area_id
    ORDER BY a.sort_order, c.code`)
}
