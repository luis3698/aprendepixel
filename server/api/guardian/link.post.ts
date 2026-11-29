import { and, eq, gt, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { consents, guardianLinkCodes, guardianLinks } from '../../database/schema'

/**
 * POST /api/guardian/link — el ACUDIENTE escribe el código que le dio el estudiante.
 * Tener el código = autorización del estudiante. Se registra el consentimiento de acompañamiento.
 */
export default defineEventHandler(async (event) => {
  const guardian = await requireRole(event, 'guardian')
  const { code } = await readValidated(event, z.object({ code: codeSchema }))
  await assertRateLimit(event, 'guardian_code', String(guardian.id))
  const db = useDb()
  const now = new Date()

  const studentId = await db.transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(guardianLinkCodes)
      .where(and(eq(guardianLinkCodes.codeHash, sha256(code)), isNull(guardianLinkCodes.usedAt), gt(guardianLinkCodes.expiresAt, now)))
      .for('update')
    if (!row) return null
    if (row.studentUserId === guardian.id) return -1
    await tx.update(guardianLinkCodes).set({ usedAt: now }).where(eq(guardianLinkCodes.id, row.id))
    await tx
      .insert(guardianLinks)
      .values({ guardianUserId: guardian.id, studentUserId: row.studentUserId, status: 'active', linkedAt: now })
      .onDuplicateKeyUpdate({ set: { status: 'active', linkedAt: now, revokedAt: null, revokedByUserId: null } })
    await tx.insert(consents).values({ userId: row.studentUserId, type: 'guardian', version: CONSENT_VERSION, grantedAt: now, grantedByUserId: guardian.id })
    return row.studentUserId
  })

  if (studentId === -1) throw createError({ statusCode: 400, statusMessage: 'No puedes vincular tu propia cuenta.' })
  if (!studentId) throw createError({ statusCode: 400, statusMessage: 'El código no es válido o ya venció. Pídele al estudiante que genere uno nuevo.' })
  return { ok: true }
})
