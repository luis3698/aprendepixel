import { and, eq, gt, isNull, ne, or, sql } from 'drizzle-orm'
import { z } from 'zod'
import { consents, guardianLinkCodes, guardianLinks, profiles } from '../../database/schema'

/** Máximo de acudientes activos por estudiante (evita que un código filtrado sirva para muchas cuentas). */
const MAX_GUARDIANS = 4

/**
 * POST /api/guardian/link — el ACUDIENTE escribe el código que le dio el estudiante.
 * Tener el código = autorización del estudiante. El código es permanente y sirve para varios acudientes.
 * Se registra el consentimiento y el estudiante recibe un aviso de que alguien se vinculó.
 */
export default defineEventHandler(async (event) => {
  const guardian = await requireRole(event, 'guardian')
  const { code } = await readValidated(event, z.object({ code: codeSchema }))
  await assertUserRateLimit('guardian_code', guardian.id)
  const db = useDb()
  const now = new Date()

  const result = await db.transaction(async (tx) => {
    const [row] = await tx
      .select()
      .from(guardianLinkCodes)
      .where(and(eq(guardianLinkCodes.codeHash, sha256(code)), isNull(guardianLinkCodes.usedAt), or(isNull(guardianLinkCodes.expiresAt), gt(guardianLinkCodes.expiresAt, now))))
      .for('update')
    if (!row) return { error: 'El código no es válido. Pídele al estudiante que revise su código en su perfil.' }
    if (row.studentUserId === guardian.id) return { error: 'No puedes vincular tu propia cuenta.' }
    const [active] = await tx
      .select({ n: sql<number>`COUNT(*)` })
      .from(guardianLinks)
      .where(and(eq(guardianLinks.studentUserId, row.studentUserId), eq(guardianLinks.status, 'active'), ne(guardianLinks.guardianUserId, guardian.id)))
    // Si el estudiante desvinculó a este acudiente, el mismo código ya no sirve: necesita uno creado después.
    const [prev] = await tx
      .select({ revokedAt: guardianLinks.revokedAt, revokedBy: guardianLinks.revokedByUserId })
      .from(guardianLinks)
      .where(and(eq(guardianLinks.guardianUserId, guardian.id), eq(guardianLinks.studentUserId, row.studentUserId)))
    if (prev?.revokedAt && prev.revokedBy === row.studentUserId && row.createdAt <= prev.revokedAt) {
      return { error: 'El estudiante te desvinculó. Para volver a vincularte, pídele que cambie su código y te dé el nuevo.' }
    }
    if (Number(active?.n ?? 0) >= MAX_GUARDIANS) return { error: `Este estudiante ya tiene ${MAX_GUARDIANS} acudientes vinculados. Debe desvincular uno antes.` }
    // Los códigos antiguos (de 48 horas) siguen siendo de un solo uso.
    if (row.expiresAt) await tx.update(guardianLinkCodes).set({ usedAt: now }).where(eq(guardianLinkCodes.id, row.id))
    await tx
      .insert(guardianLinks)
      .values({ guardianUserId: guardian.id, studentUserId: row.studentUserId, status: 'active', linkedAt: now })
      .onDuplicateKeyUpdate({ set: { status: 'active', linkedAt: now, revokedAt: null, revokedByUserId: null } })
    await tx.insert(consents).values({ userId: row.studentUserId, type: 'guardian', version: CONSENT_VERSION, grantedAt: now, grantedByUserId: guardian.id })
    return { studentId: row.studentUserId }
  })

  if ('error' in result) throw createError({ statusCode: 400, message: result.error })
  // Aviso al estudiante: si no reconoce a esa persona, puede desvincularla desde su perfil.
  const [g] = await db.select({ alias: profiles.alias }).from(profiles).where(eq(profiles.userId, guardian.id))
  notifyInBackground([result.studentId], {
    title: 'Un acudiente se vinculó a tu cuenta',
    body: `${g?.alias ?? 'Un acudiente'} ahora puede ver tu progreso. Si no lo conoces, desvincúlalo en tu perfil.`,
    link: '/perfil',
  })
  return { ok: true }
})
