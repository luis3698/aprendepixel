import { sql } from 'drizzle-orm'

export type LeccionRefuerzo = { lessonId: number; lessonKey: string; lessonTitle: string; courseSlug: string; courseTitle: string; preguntas: number }

/**
 * Lección publicada cuyas prácticas trabajan más la competencia indicada, del grado más cercano al del estudiante
 * (primero el mismo grado, luego los vecinos) y que el estudiante todavía no haya completado.
 * Si ya completó todas, devuelve una completada (sirve igual como repaso).
 */
export async function leccionParaCompetencia(code: string, studentUserId: number, grado: number | null): Promise<LeccionRefuerzo | null> {
  const g = grado ?? 6
  const buscar = async (soloPendientes: boolean) => {
    const [fila] = await rows<{ lesson_id: number; lesson_key: string; lesson_title: string; course_slug: string; course_title: string; n: number; dist: number }>(sql`
      SELECT l.id AS lesson_id, l.\`key\` AS lesson_key, l.title AS lesson_title, c.slug AS course_slug, c.title AS course_title,
             COUNT(*) AS n, MIN(ABS(COALESCE(gr.number, ${g}) - ${g})) AS dist
      FROM lessons l
      JOIN modules m ON m.id = l.module_id
      JOIN courses c ON c.id = m.course_id AND c.status = 'published'
      JOIN assessments a ON a.lesson_id = l.id AND a.type = 'practice'
      JOIN assessment_questions aq ON aq.assessment_id = a.id
      JOIN questions q ON q.id = aq.question_id AND q.status = 'published'
      JOIN competencies k ON k.id = q.competency_id AND k.code = ${code}
      LEFT JOIN course_grades cg ON cg.course_id = c.id
      LEFT JOIN grades gr ON gr.id = cg.grade_id
      WHERE ${soloPendientes ? sql`NOT EXISTS (SELECT 1 FROM lesson_progress lp WHERE lp.lesson_id = l.id AND lp.user_id = ${studentUserId} AND lp.status = 'completed')` : sql`1 = 1`}
      GROUP BY l.id, l.\`key\`, l.title, c.slug, c.title
      ORDER BY dist ASC, n DESC, l.id ASC
      LIMIT 1`)
    return fila
  }
  const f = (await buscar(true)) ?? (await buscar(false))
  if (!f) return null
  return { lessonId: Number(f.lesson_id), lessonKey: f.lesson_key, lessonTitle: f.lesson_title, courseSlug: f.course_slug, courseTitle: f.course_title, preguntas: Number(f.n) }
}

export type Refuerzo = {
  id: number
  groupId: number
  alias: string
  competencia: string
  lessonTitle: string
  lessonKey: string
  courseSlug: string
  courseTitle: string
  assignedAt: string
  completed: boolean
}

/** Refuerzos asignados que cumplen la condición `where` (sobre la tabla `r`), con su estado de avance. */
export async function refuerzosDe(where: ReturnType<typeof sql>): Promise<Refuerzo[]> {
  const filas = await rows<{ id: number; group_id: number; alias: string; competencia: string; lesson_title: string; lesson_key: string; course_slug: string; course_title: string; assigned_at: string; completed: number }>(sql`
    SELECT r.id, r.group_id, p.alias, COALESCE(k.name, r.competency_code) AS competencia, l.title AS lesson_title, l.\`key\` AS lesson_key,
           c.slug AS course_slug, c.title AS course_title, r.created_at AS assigned_at,
           EXISTS (SELECT 1 FROM lesson_progress lp WHERE lp.lesson_id = r.lesson_id AND lp.user_id = r.student_user_id AND lp.status = 'completed') AS completed
    FROM class_group_reinforcements r
    JOIN profiles p ON p.user_id = r.student_user_id
    JOIN lessons l ON l.id = r.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
    LEFT JOIN competencies k ON k.code = r.competency_code
    WHERE ${where}
    ORDER BY r.created_at DESC, p.alias ASC
    LIMIT 300`)
  return filas.map((f) => ({
    id: Number(f.id),
    groupId: Number(f.group_id),
    alias: f.alias,
    competencia: f.competencia,
    lessonTitle: f.lesson_title,
    lessonKey: f.lesson_key,
    courseSlug: f.course_slug,
    courseTitle: f.course_title,
    assignedAt: f.assigned_at,
    completed: !!Number(f.completed),
  }))
}
