import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../../../database/schema'

/**
 * POST /api/admin/users/:id/email — el administrador cambia el correo de una cuenta (p. ej. si la persona perdió
 * el acceso a su correo). Se cambia en Firebase y en la base de datos, se cierran sus sesiones y, si se pide,
 * Firebase envía al correo NUEVO el enlace para crear una contraseña.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { newEmail, sendReset } = await readValidated(event, z.object({ newEmail: emailSchema, sendReset: z.boolean().default(true) }))
  const db = useDb()
  const [target] = await db.select({ id: users.id, firebaseUid: users.firebaseUid, email: users.email }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (!target) throw createError({ statusCode: 404, message: 'Cuenta no encontrada.' })
  const email = normalizeEmail(newEmail)
  if (email === target.email) throw createError({ statusCode: 400, message: 'Ese ya es el correo de la cuenta.' })
  const [taken] = await db.select({ id: users.id }).from(users).where(eq(users.email, email))
  if (taken) throw createError({ statusCode: 409, message: 'Ese correo ya pertenece a otra cuenta.', data: { field: 'newEmail' } })

  try {
    // El administrador responde por el correo: queda verificado.
    await firebaseAuth().updateUser(target.firebaseUid, { email, emailVerified: true })
  } catch (e: any) {
    if (e?.code === 'auth/email-already-exists') throw createError({ statusCode: 409, message: 'Ese correo ya tiene una cuenta en Firebase.', data: { field: 'newEmail' } })
    throw createError({ statusCode: 502, message: 'Firebase no pudo cambiar el correo.' })
  }
  await db.update(users).set({ email, emailVerifiedAt: new Date() }).where(eq(users.id, target.id))
  await revokeAllSessions(target.id)
  if (sendReset) await sendFirebasePasswordReset(email)
  await audit(event, 'user.email', 'user', getRouterParam(event, 'id') ?? '', `Cambió el correo ${target.email} → ${email}${sendReset ? ' y envió restablecimiento' : ''}`)
  return { ok: true }
})
