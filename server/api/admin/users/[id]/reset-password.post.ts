import { eq } from 'drizzle-orm'
import { users } from '../../../../database/schema'

/** POST /api/admin/users/:id/reset-password — Firebase envía al correo ACTUAL de la cuenta el enlace para crear una contraseña nueva. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const [target] = await useDb().select({ email: users.email, status: users.status }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (!target || target.status === 'deleted') throw createError({ statusCode: 404, statusMessage: 'Cuenta no encontrada.' })
  await sendFirebasePasswordReset(target.email)
  return { ok: true, email: target.email }
})
