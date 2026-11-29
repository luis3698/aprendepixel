import { and, eq, isNull } from 'drizzle-orm'
import { guardianLinkCodes } from '../../database/schema'

const CODE_HOURS = 48

/**
 * POST /api/guardian/codes — el ESTUDIANTE genera un código para que su acudiente lo vincule.
 * Un solo uso, vence en 48 h; en la base de datos solo se guarda su hash. Generar uno nuevo anula los anteriores.
 */
export default defineEventHandler(async (event) => {
  const student = await requireRole(event, 'student')
  const db = useDb()
  const now = new Date()
  await db.update(guardianLinkCodes).set({ usedAt: now }).where(and(eq(guardianLinkCodes.studentUserId, student.id), isNull(guardianLinkCodes.usedAt)))
  const code = generateCode(8)
  const expiresAt = minutesFromNow(CODE_HOURS * 60)
  await db.insert(guardianLinkCodes).values({ studentUserId: student.id, codeHash: sha256(code), expiresAt })
  return { code, expiresAt }
})
