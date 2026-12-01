import { and, eq, isNull } from 'drizzle-orm'
import { guardianLinkCodes } from '../../database/schema'

/**
 * POST /api/guardian/codes — el ESTUDIANTE crea (o cambia) su código para acudientes.
 * El código es permanente: no vence y sirve para varios acudientes, hasta que el estudiante lo cambie.
 * Cambiarlo anula el anterior (los acudientes ya vinculados siguen vinculados).
 * Para buscarlo se usa su hash; para volver a mostrarlo se guarda CIFRADO (si no hay clave, solo se muestra esta vez).
 */
export default defineEventHandler(async (event) => {
  const student = await requireRole(event, 'student')
  const db = useDb()
  await db.update(guardianLinkCodes).set({ usedAt: new Date() }).where(and(eq(guardianLinkCodes.studentUserId, student.id), isNull(guardianLinkCodes.usedAt)))
  const code = generateCode(8)
  await db.insert(guardianLinkCodes).values({ studentUserId: student.id, codeHash: sha256(code), code: canEncrypt() ? encryptText(code) : null, expiresAt: null })
  return { code }
})
