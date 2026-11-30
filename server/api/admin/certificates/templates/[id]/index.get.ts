import { sql } from 'drizzle-orm'

/** GET /api/admin/certificates/templates/:id — diseño de la plantilla y los cursos (con la plantilla que usa cada uno). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const t = await getTemplateOr404(getRouterParam(event, 'id') ?? '')
  const courses = await rows<{ slug: string; title: string; status: string; area: string; template_id: string | null; template_name: string | null }>(sql`
    SELECT c.slug, c.title, c.status, a.name_teen AS area, t.public_id AS template_id, t.name AS template_name
    FROM courses c
    JOIN subject_areas a ON a.id = c.area_id
    LEFT JOIN course_certificate_templates ct ON ct.course_id = c.id
    LEFT JOIN certificate_templates t ON t.id = ct.template_id
    WHERE c.status <> 'archived'
    ORDER BY a.id, c.title`)
  return {
    id: t.publicId,
    name: t.name,
    design: typeof t.design === 'string' ? JSON.parse(t.design) : t.design,
    updatedAt: t.updatedAt,
    courses,
  }
})
