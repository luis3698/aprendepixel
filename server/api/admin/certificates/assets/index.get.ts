import { desc } from 'drizzle-orm'
import { certificateAssets } from '../../../../database/schema'

/** GET /api/admin/certificates/assets — biblioteca de imágenes para certificados (sin los bytes). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const rows = await useDb()
    .select({ id: certificateAssets.publicId, name: certificateAssets.name, kind: certificateAssets.kind, width: certificateAssets.width, height: certificateAssets.height, size: certificateAssets.size })
    .from(certificateAssets)
    .orderBy(desc(certificateAssets.createdAt))
  return { assets: rows }
})
