import { eq, isNull } from 'drizzle-orm'
import { certificateAssets, certificateTemplates } from '../../../../database/schema'

/** DELETE /api/admin/certificates/assets/:id — borra una imagen si ninguna plantilla la usa. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const id = getRouterParam(event, 'id') ?? ''
  const templates = await useDb().select({ name: certificateTemplates.name, design: certificateTemplates.design }).from(certificateTemplates).where(isNull(certificateTemplates.archivedAt))
  const usedBy = templates.filter((t) => {
    const d = certDesignSchema.safeParse(typeof t.design === 'string' ? JSON.parse(t.design) : t.design)
    return d.success && designAssetIds(d.data).includes(id)
  })
  if (usedBy.length) throw createError({ statusCode: 409, message: `La imagen se usa en: ${usedBy.map((t) => t.name).join(', ')}. Quítala de esas plantillas primero.` })
  await useDb().delete(certificateAssets).where(eq(certificateAssets.publicId, id))
  await audit(event, 'certificate.asset_delete', 'certificate_asset', id, 'Borró una imagen de certificados')
  return { ok: true }
})
