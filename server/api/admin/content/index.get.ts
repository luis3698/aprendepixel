import { sql } from 'drizzle-orm'

/** GET /api/admin/content — cursos, pruebas y rutas, con su estado, origen y público. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const audience = (col: string, id: string) => sql.raw(`(SELECT COUNT(*) FROM content_audiences ca WHERE ca.${col} = ${id})`)
  const [coursesList, testsList, pathsList] = await Promise.all([
    rows(sql`
      SELECT c.slug, c.title, c.status, c.version, c.updated_at, a.name_teen AS area, a.color,
             (SELECT GROUP_CONCAT(g.number ORDER BY g.number) FROM course_grades cg JOIN grades g ON g.id = cg.grade_id WHERE cg.course_id = c.id) AS grades,
             (SELECT COUNT(*) FROM modules m JOIN lessons l ON l.module_id = m.id WHERE m.course_id = c.id) AS lessons,
             EXISTS (SELECT 1 FROM admin_content ac WHERE ac.kind = 'course' AND ac.key = c.slug) AS panel,
             ${audience('course_id', 'c.id')} AS audience
      FROM courses c JOIN subject_areas a ON a.id = c.area_id
      ORDER BY c.updated_at DESC`),
    rows(sql`
      SELECT t.key, t.title, t.type, t.min_grade, t.max_grade, t.is_published, t.updated_at,
             (SELECT COUNT(*) FROM assessment_questions aq WHERE aq.assessment_id = t.id) AS questions,
             EXISTS (SELECT 1 FROM admin_content ac WHERE ac.kind = 'test' AND ac.key = t.key) AS panel,
             ${audience('assessment_id', 't.id')} AS audience
      FROM assessments t WHERE t.course_id IS NULL
      ORDER BY t.type, t.min_grade, t.key`),
    rows(sql`
      SELECT p.slug, p.title, p.status, p.updated_at,
             (SELECT COUNT(*) FROM learning_path_courses lpc WHERE lpc.path_id = p.id) AS courses,
             EXISTS (SELECT 1 FROM admin_content ac WHERE ac.kind = 'path' AND ac.key = p.slug) AS panel,
             ${audience('path_id', 'p.id')} AS audience
      FROM learning_paths p
      ORDER BY p.sort_order, p.title`),
  ])
  return { courses: coursesList, tests: testsList, paths: pathsList }
})
