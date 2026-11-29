import { and, eq, gt, isNull } from 'drizzle-orm'
import { emailChangeRequests, passwordResetTokens, users } from '../../database/schema'

/** POST /api/auth/reset-password — token de un solo uso; cierra todas las sesiones abiertas. */
export default defineEventHandler(async (event) => {
  const { token, password } = await readValidated(event, resetPasswordSchema)
  await assertRateLimit(event, 'password_reset', 'reset')
  const passwordHash = await hashPassword(password)

  const userId = await useDb().transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(passwordResetTokens)
      .where(and(eq(passwordResetTokens.tokenHash, sha256(token)), isNull(passwordResetTokens.usedAt), gt(passwordResetTokens.expiresAt, new Date())))
      .for('update')
    if (!row) return null
    await tx.update(passwordResetTokens).set({ usedAt: new Date() }).where(eq(passwordResetTokens.id, row.id))
    await tx.update(users).set({ passwordHash }).where(eq(users.id, row.userId))
    // Al cambiar la contraseña se anulan los demás enlaces pendientes, incluidos los cambios de correo:
    // si alguien pidió cambiar el correo sin permiso, restablecer la contraseña lo cancela.
    const now = new Date()
    await tx.update(passwordResetTokens).set({ usedAt: now }).where(and(eq(passwordResetTokens.userId, row.userId), isNull(passwordResetTokens.usedAt)))
    await tx.update(emailChangeRequests).set({ usedAt: now }).where(and(eq(emailChangeRequests.userId, row.userId), isNull(emailChangeRequests.usedAt)))
    return row.userId
  })

  if (!userId) {
    throw createError({ statusCode: 400, statusMessage: 'El enlace no es válido o ya venció. Solicita uno nuevo.' })
  }
  await revokeAllSessions(userId)
  return { ok: true }
})
