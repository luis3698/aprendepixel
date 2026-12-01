import { and, desc, eq, isNotNull, isNull } from 'drizzle-orm'
import { guardianLinkCodes } from '../../database/schema'

/** GET /api/guardian/codes — código permanente vigente del estudiante (o null si aún no tiene). */
export default defineEventHandler(async (event) => {
  const student = await requireRole(event, 'student')
  const [row] = await useDb()
    .select({ code: guardianLinkCodes.code })
    .from(guardianLinkCodes)
    .where(and(eq(guardianLinkCodes.studentUserId, student.id), isNull(guardianLinkCodes.usedAt), isNull(guardianLinkCodes.expiresAt), isNotNull(guardianLinkCodes.code)))
    .orderBy(desc(guardianLinkCodes.id))
    .limit(1)
  return { code: decryptText(row?.code) }
})
