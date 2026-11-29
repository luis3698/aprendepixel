import { and, eq, gt, isNull } from 'drizzle-orm'
import { emailChangeRequests, users } from '../../../database/schema'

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
    await tx.update(users).set({ email: row.newEmail, emailVerifiedAt: new Date() }).where(eq(users.id, row.userId))
    return row.userId
  })

  if (typeof result === 'string') return sendRedirect(event, `/perfil?correo=${result}`)
  // Por seguridad, se cierran todas las sesiones: hay que volver a entrar con el correo nuevo.
  await revokeAllSessions(result)
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
  return sendRedirect(event, '/acceso?correo=actualizado')
})
