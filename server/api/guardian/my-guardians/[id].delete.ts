import { and, eq } from 'drizzle-orm'
import { guardianLinks, users } from '../../../database/schema'

/**
 * DELETE /api/guardian/my-guardians/:id — el ESTUDIANTE desvincula a un acudiente.
 * Su código se cambia solo por uno nuevo: así la persona desvinculada no puede volver a entrar
 * con el código que ya conocía (ni con esta cuenta ni con otra).
 */
export default defineEventHandler(async (event) => {
  const student = await requireUser(event)
  const db = useDb()
  const [g] = await db.select({ id: users.id }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (!g) return { ok: true, codeChanged: false }
  const codeChanged = await db.transaction(async (tx) => {
    const [res] = await tx
      .update(guardianLinks)
      .set({ status: 'revoked', revokedAt: new Date(), revokedByUserId: student.id })
      .where(and(eq(guardianLinks.guardianUserId, g.id), eq(guardianLinks.studentUserId, student.id), eq(guardianLinks.status, 'active')))
    if (!res.affectedRows) return false
    await issueGuardianCode(tx, student.id)
    return true
  })
  return { ok: true, codeChanged }
})
