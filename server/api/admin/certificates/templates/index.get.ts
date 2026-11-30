import { sql } from 'drizzle-orm'

/** GET /api/admin/certificates/templates — plantillas de certificado con la cantidad de cursos que las usan. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const templates = await rows<{ id: string; name: string; updated_at: string; courses: number; design: unknown }>(sql`
    SELECT t.public_id AS id, t.name, t.updated_at, t.design, COUNT(ct.course_id) AS courses
    FROM certificate_templates t
    LEFT JOIN course_certificate_templates ct ON ct.template_id = t.id
    WHERE t.archived_at IS NULL
    GROUP BY t.id
    ORDER BY t.updated_at DESC`)
  return {
    templates: templates.map((t) => ({ ...t, courses: Number(t.courses), design: typeof t.design === 'string' ? JSON.parse(t.design) : t.design })),
  }
})
