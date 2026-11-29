import { and, eq, gt, isNull } from 'drizzle-orm'
import { emailChangeRequests, emailVerificationTokens, passwordResetTokens, users } from '../../../database/schema'

/** GET /api/account/email/confirm?token=… — enlace del correo nuevo. Aplica el cambio y cierra las demás sesiones. */
export default defineEventHandler(async (event) => {
  const token = String(getQuery(event).token ?? '')
  if (token.length < 20 || token.length > 100) return sendRedirect(event, '/perfil?correo=invalido')
  const db = useDb()

  const result = await db.transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(emailChangeRequests)
      .where(and(eq(emailChangeRequests.tokenHash, sha256(token)), isNull(emailChangeRequests.usedAt), gt(emailChangeRequests.expiresAt, new Date())))
      .for('update')
    if (!row) return 'invalido'
    const [taken] = await tx.select({ id: users.id }).from(users).where(eq(users.email, row.newEmail))
    await tx.update(emailChangeRequests).set({ usedAt: new Date() }).where(eq(emailChangeRequests.id, row.id))
    if (taken) return 'en-uso'
    const now = new Date()
    await tx.update(users).set({ email: row.newEmail, emailVerifiedAt: now }).where(eq(users.id, row.userId))
    // Los enlaces emitidos para el correo anterior dejan de servir.
    await tx.update(emailChangeRequests).set({ usedAt: now }).where(and(eq(emailChangeRequests.userId, row.userId), isNull(emailChangeRequests.usedAt)))
    await tx.update(passwordResetTokens).set({ usedAt: now }).where(and(eq(passwordResetTokens.userId, row.userId), isNull(passwordResetTokens.usedAt)))
    await tx.update(emailVerificationTokens).set({ usedAt: now }).where(and(eq(emailVerificationTokens.userId, row.userId), isNull(emailVerificationTokens.usedAt)))
    return row.userId
  })

  if (typeof result === 'string') return sendRedirect(event, `/perfil?correo=${result}`)
  // Por seguridad, se cierran todas las sesiones: hay que volver a entrar con el correo nuevo.
  await revokeAllSessions(result)
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
  return sendRedirect(event, '/acceso?correo=actualizado')
})
