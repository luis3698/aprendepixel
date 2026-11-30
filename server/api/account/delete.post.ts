import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../../database/schema'

/**
 * POST /api/account/delete — elimina la cuenta en Firebase y TODOS sus datos locales
 * (perfil, progreso, puntos, grupos, vínculos). Exige un token de Firebase reciente
 * (la persona acaba de escribir su contraseña) y escribir "ELIMINAR".
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event, { verified: false })
  const { idToken } = await readValidated(
    event,
    z.object({
      idToken: z.string().min(20).max(4096),
      confirmText: z.string().trim().refine((v) => v.toUpperCase() === 'ELIMINAR', 'Escribe ELIMINAR para confirmar.'),
    }),
  )
  await assertUserRateLimit('login', user.id, 'delete')
  // Contraseña escrita en los últimos 5 minutos.
  const token = await verifyFirebaseToken(idToken, { maxAgeSeconds: 300 })
  const db = useDb()
  const [me] = await db.select({ firebaseUid: users.firebaseUid }).from(users).where(eq(users.id, user.id))
  if (!me || me.firebaseUid !== token.uid) throw createError({ statusCode: 403, statusMessage: 'Esa no es tu cuenta.' })

  // Primero en Firebase (si falla, no se borra nada local y se puede reintentar).
  try {
    await firebaseAuth().deleteUser(token.uid)
  } catch (e: any) {
    if (e?.code !== 'auth/user-not-found') throw createError({ statusCode: 502, statusMessage: 'No pudimos eliminar la cuenta en este momento. Intenta de nuevo.' })
  }
  await db.delete(users).where(eq(users.id, user.id))
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
  event.context.user = null
  return { ok: true }
})
