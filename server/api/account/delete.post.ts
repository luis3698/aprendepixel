import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../database/schema'

/**
 * POST /api/account/delete — elimina la cuenta y TODOS sus datos (perfil, progreso, puntos, grupos, vínculos).
 * Exige la contraseña y escribir "ELIMINAR". El borrado es real (claves foráneas en cascada), no una marca.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event, { verified: false })
  const { password } = await readValidated(
    event,
    z.object({
      password: z.string().min(1).max(128),
      confirmText: z.string().trim().refine((v) => v.toUpperCase() === 'ELIMINAR', 'Escribe ELIMINAR para confirmar.'),
    }),
  )
  await assertRateLimit(event, 'login', `delete:${user.id}`)
  const db = useDb()
  const [me] = await db.select({ passwordHash: users.passwordHash }).from(users).where(eq(users.id, user.id))
  if (!(await verifyPassword(me?.passwordHash ?? null, password))) {
    throw createError({ statusCode: 400, statusMessage: 'La contraseña no es correcta.', data: { field: 'password' } })
  }

  await db.delete(users).where(eq(users.id, user.id))
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
  event.context.user = null
  return { ok: true }
})
