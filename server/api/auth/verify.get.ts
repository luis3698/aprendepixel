import { and, eq, gt, isNull } from 'drizzle-orm'
import { emailVerificationTokens, users } from '../../database/schema'

/** GET /api/auth/verify?token=… — enlace del correo. Activa la cuenta y redirige. */
export default defineEventHandler(async (event) => {
  const token = String(getQuery(event).token ?? '')
  if (token.length < 20 || token.length > 100) return sendRedirect(event, '/verificar-correo?estado=invalido')

  const db = useDb()
  const userId = await db.transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(emailVerificationTokens)
      .where(
        and(
          eq(emailVerificationTokens.tokenHash, sha256(token)),
          isNull(emailVerificationTokens.usedAt),
          gt(emailVerificationTokens.expiresAt, new Date()),
        ),
      )
      .for('update')
    if (!row) return null
    const now = new Date()
    await tx.update(emailVerificationTokens).set({ usedAt: now }).where(eq(emailVerificationTokens.id, row.id))
    await tx.update(users).set({ emailVerifiedAt: now, status: 'active' }).where(and(eq(users.id, row.userId), eq(users.status, 'pending')))
    return row.userId
  })

  if (!userId) return sendRedirect(event, '/verificar-correo?estado=invalido')
  const roleList = await getUserRoles(userId)
  const home = roleList.includes('teacher') ? '/docente' : roleList.includes('guardian') ? '/acudiente' : '/bienvenida'
  return sendRedirect(event, `${home}?verificado=1`)
})
