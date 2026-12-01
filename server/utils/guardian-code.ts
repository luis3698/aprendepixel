import { and, eq, isNull } from 'drizzle-orm'
import { guardianLinkCodes } from '../database/schema'

type Db = ReturnType<typeof useDb>
type Tx = Parameters<Parameters<Db['transaction']>[0]>[0]

/**
 * Anula los códigos vigentes del estudiante y le crea uno nuevo (permanente).
 * Para buscarlo se usa su hash; para volver a mostrarlo se guarda CIFRADO (si no hay clave, solo se muestra esta vez).
 */
export async function issueGuardianCode(db: Db | Tx, studentUserId: number): Promise<string> {
  await db.update(guardianLinkCodes).set({ usedAt: new Date() }).where(and(eq(guardianLinkCodes.studentUserId, studentUserId), isNull(guardianLinkCodes.usedAt)))
  const code = generateCode(8)
  await db.insert(guardianLinkCodes).values({ studentUserId, codeHash: sha256(code), code: canEncrypt() ? encryptText(code) : null, expiresAt: null })
  return code
}
