import { and, eq, inArray, notInArray } from 'drizzle-orm'
import { z } from 'zod'
import { courseCertificateTemplates, courses } from '../../../../../database/schema'

/**
 * PUT /api/admin/certificates/templates/:id/courses — define qué cursos usan esta plantilla.
 * Los cursos elegidos pasan a usarla (aunque antes usaran otra); los que se quitan vuelven al diseño por defecto.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const t = await getTemplateOr404(getRouterParam(event, 'id') ?? '')
  const { courseSlugs } = await readValidated(event, z.object({ courseSlugs: z.array(z.string().min(1).max(120)).max(500) }))
  const db = useDb()
  const chosen = courseSlugs.length ? await db.select({ id: courses.id }).from(courses).where(inArray(courses.slug, courseSlugs)) : []
  const ids = chosen.map((c) => c.id)
  await db.transaction(async (tx) => {
    await tx
      .delete(courseCertificateTemplates)
      .where(ids.length ? and(eq(courseCertificateTemplates.templateId, t.id), notInArray(courseCertificateTemplates.courseId, ids)) : eq(courseCertificateTemplates.templateId, t.id))
    for (const courseId of ids) {
      await tx.insert(courseCertificateTemplates).values({ courseId, templateId: t.id }).onDuplicateKeyUpdate({ set: { templateId: t.id } })
    }
  })
  await audit(event, 'certificate.courses', 'certificate_template', t.publicId, `Asignó «${t.name}» a ${ids.length} curso(s)`)
  return { ok: true, courses: ids.length }
})
