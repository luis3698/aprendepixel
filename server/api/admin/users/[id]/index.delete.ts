import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../../../database/schema'

/** DELETE /api/admin/users/:id — elimina la cuenta en Firebase y todos sus datos. No se puede eliminar la propia cuenta. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  await readValidated(event, z.object({ confirm: z.literal('ELIMINAR', { error: 'Escribe ELIMINAR para confirmar.' }) }))
  const [target] = await useDb().select({ id: users.id, firebaseUid: users.firebaseUid }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (!target) throw createError({ statusCode: 404, statusMessage: 'Cuenta no encontrada.' })
  if (target.id === admin.id) throw createError({ statusCode: 400, statusMessage: 'No puedes eliminar tu propia cuenta desde aquí.' })
  await deleteAccountCompletely(target.id, target.firebaseUid)
  return { ok: true }
})
