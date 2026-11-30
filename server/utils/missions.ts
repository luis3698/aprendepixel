import { sql } from 'drizzle-orm'
import type { BaseChallenge, MissionFacts } from '../../shared/utils/missions'

/** Datos del estudiante para elegir sus retos dinámicos (ver shared/utils/missions.ts). */
export async function missionFacts(userId: number, base: BaseChallenge[], streak: number, activeToday: boolean): Promise<MissionFacts> {
  const today = colombiaDate()
  const [[last], [nearly], [untried], [counts]] = await Promise.all([
    // Último curso sin terminar en el que estudió y su primera lección pendiente (en orden).
    rows<{ course_slug: string; course_title: string; lesson_key: string; lesson_title: string }>(sql`
      SELECT c.slug AS course_slug, c.title AS course_title, l.\`key\` AS lesson_key, l.title AS lesson_title
      FROM enrollments e
      JOIN courses c ON c.id = e.course_id AND c.status = 'published'
      JOIN modules m ON m.course_id = c.id
      JOIN lessons l ON l.module_id = m.id
      WHERE e.user_id = ${userId} AND e.completed_at IS NULL
        AND NOT EXISTS (SELECT 1 FROM lesson_progress lp WHERE lp.user_id = ${userId} AND lp.lesson_id = l.id AND lp.status = 'completed')
      ORDER BY e.last_activity_at DESC, m.position, l.position
      LIMIT 1`),
    // Curso con 50–99 % de lecciones completadas.
    rows<{ slug: string; title: string; pct: number }>(sql`
      SELECT c.slug, c.title, ROUND(100 * SUM(lp.status = 'completed') / COUNT(l.id)) AS pct
      FROM enrollments e
      JOIN courses c ON c.id = e.course_id AND c.status = 'published'
      JOIN modules m ON m.course_id = c.id
      JOIN lessons l ON l.module_id = m.id
      LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ${userId}
      WHERE e.user_id = ${userId}
      GROUP BY c.id, c.slug, c.title
      HAVING pct BETWEEN 50 AND 99
      ORDER BY pct DESC
      LIMIT 1`),
    // Un área sin cursos empezados.
    rows<{ code: string; name: string }>(sql`
      SELECT a.code, a.name_teen AS name FROM subject_areas a
      WHERE NOT EXISTS (SELECT 1 FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = ${userId} AND c.area_id = a.id)
      ORDER BY a.id LIMIT 1`),
    rows<{ review_due: number; diagnostic: number; mock: number; adaptive_today: number; grade: number | null }>(sql`
      SELECT
        (SELECT COUNT(*) FROM review_items WHERE user_id = ${userId} AND mastered_at IS NULL AND due_date <= ${today}) AS review_due,
        (SELECT COUNT(*) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id WHERE at.user_id = ${userId} AND at.status = 'submitted' AND a.type = 'diagnostic') AS diagnostic,
        (SELECT COUNT(*) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id WHERE at.user_id = ${userId} AND at.status = 'submitted' AND a.type = 'mock_exam') AS mock,
        (SELECT COUNT(*) FROM adaptive_answers WHERE user_id = ${userId} AND DATE(answered_at - INTERVAL 5 HOUR) = ${today}) AS adaptive_today,
        (SELECT g.number FROM profiles p JOIN grades g ON g.id = p.grade_id WHERE p.user_id = ${userId}) AS grade`),
  ])
  return {
    base,
    nextLesson: last ? { courseSlug: last.course_slug, courseTitle: last.course_title, lessonKey: last.lesson_key, lessonTitle: last.lesson_title } : null,
    nearlyDone: nearly ? { slug: nearly.slug, title: nearly.title, pct: Number(nearly.pct) } : null,
    untriedArea: untried ?? null,
    reviewDue: Number(counts?.review_due ?? 0),
    diagnosticDone: Number(counts?.diagnostic ?? 0) > 0,
    mockDone: Number(counts?.mock ?? 0) > 0,
    adaptiveToday: Number(counts?.adaptive_today ?? 0),
    streak,
    activeToday,
    grade: counts?.grade ?? null,
  }
}
