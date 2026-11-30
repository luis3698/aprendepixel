import { sql } from 'drizzle-orm'
import { z } from 'zod'

/** GET /api/admin/requests?status= — solicitudes de contenido personalizado de los colegios. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { status } = z.object({ status: z.enum(['received', 'in_progress', 'delivered', 'rejected']).optional() }).parse(getQuery(event))
  const where = status ? sql`WHERE r.status = ${status}` : sql``
  const requests = await rows(sql`
    SELECT r.id, r.requested_type, r.grade_numbers, r.title, r.description, r.requester_role, r.status, r.notes, r.created_at, r.updated_at,
           s.id AS school_id, s.name AS school_name, m.name AS municipality, d.name AS department,
           c.slug AS course_slug, c.title AS course_title, p.slug AS path_slug, p.title AS path_title, t.key AS test_key, t.title AS test_title
    FROM school_content_requests r
    JOIN schools s ON s.id = r.school_id
    JOIN municipalities m ON m.id = s.municipality_id
    JOIN departments d ON d.id = m.department_id
    LEFT JOIN courses c ON c.id = r.course_id
    LEFT JOIN learning_paths p ON p.id = r.path_id
    LEFT JOIN assessments t ON t.id = r.assessment_id
    ${where}
    ORDER BY FIELD(r.status, 'received', 'in_progress', 'delivered', 'rejected'), r.created_at DESC
    LIMIT 300`)
  return { requests }
})
