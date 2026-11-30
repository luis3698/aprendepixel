import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { certificateTemplates } from '../../../../../database/schema'

/** PUT /api/admin/certificates/templates/:id — guarda el nombre y el diseño de la plantilla. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const t = await getTemplateOr404(getRouterParam(event, 'id') ?? '')
  const data = await readValidated(event, z.object({ name: z.string().trim().min(3, 'Escribe un nombre para la plantilla.').max(120), design: z.unknown() }))
  const design = await validateDesign(data.design)
  await useDb().update(certificateTemplates).set({ name: data.name, design, updatedByUserId: admin.id }).where(eq(certificateTemplates.id, t.id))
  await audit(event, 'certificate.update', 'certificate_template', t.publicId, `Guardó la plantilla «${data.name}»`)
  return { ok: true }
})
