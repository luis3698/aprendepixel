import { ulid } from 'ulid'
import { z } from 'zod'
import { certificateTemplates } from '../../../../database/schema'

/** POST /api/admin/certificates/templates — crea una plantilla (con el diseño inicial o una copia de otro). */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, z.object({ name: z.string().trim().min(3, 'Escribe un nombre para la plantilla.').max(120), design: z.unknown().optional() }))
  const design = data.design ? await validateDesign(data.design) : defaultCertDesign()
  const publicId = ulid()
  await useDb().insert(certificateTemplates).values({ publicId, name: data.name, design, updatedByUserId: admin.id })
  await audit(event, 'certificate.create', 'certificate_template', publicId, `Creó la plantilla «${data.name}»`)
  return { id: publicId }
})
