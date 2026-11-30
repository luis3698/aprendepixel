import { eq } from 'drizzle-orm'
import { certificateTemplates } from '../../../../../database/schema'

/**
 * DELETE /api/admin/certificates/templates/:id — borra la plantilla.
 * Los cursos que la usaban vuelven al diseño por defecto (los certificados ya emitidos siguen siendo válidos).
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const t = await getTemplateOr404(getRouterParam(event, 'id') ?? '')
  await useDb().delete(certificateTemplates).where(eq(certificateTemplates.id, t.id))
  await audit(event, 'certificate.delete', 'certificate_template', t.publicId, `Borró la plantilla «${t.name}»`)
  return { ok: true }
})
