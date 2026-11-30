import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { accountPackages } from '../../../database/schema'

/** PATCH /api/admin/packages/:id — activar o bloquear el paquete (bloqueado = no admite registros nuevos). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { status } = await readValidated(event, z.object({ status: z.enum(['active', 'blocked']) }))
  const [r] = await useDb().update(accountPackages).set({ status }).where(eq(accountPackages.publicId, getRouterParam(event, 'id') ?? ''))
  if (!r.affectedRows) throw createError({ statusCode: 404, message: 'Paquete no encontrado.' })
  await audit(event, `package.${status === 'blocked' ? 'block' : 'activate'}`, 'package', getRouterParam(event, 'id') ?? '', status === 'blocked' ? 'Bloqueó el código del paquete' : 'Reactivó el código del paquete')
  return { ok: true }
})
