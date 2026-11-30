import { randomInt } from 'node:crypto'
import { and, count, eq } from 'drizzle-orm'
import { accountPackages, profiles } from '../database/schema'

/** Alfabeto sin caracteres que se confunden (0/O, 1/I/L). */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

/** Código de paquete legible, p. ej. «PX-7K3MQ2». */
export function newPackageCode() {
  let s = ''
  for (let i = 0; i < 7; i++) s += ALPHABET[randomInt(ALPHABET.length)]
  return `PX-${s}`
}

export const normalizePackageCode = (code: string) => code.trim().toUpperCase().replace(/\s+/g, '')

/**
 * Paquete válido para vincular una cuenta nueva: activo, sin vencer y con cupo.
 * Lanza un error legible si no se puede usar.
 */
export async function usablePackage(code: string) {
  const db = useDb()
  const [pkg] = await db.select().from(accountPackages).where(eq(accountPackages.code, normalizePackageCode(code)))
  if (!pkg) throw createError({ statusCode: 400, statusMessage: 'El código de paquete no existe. Revísalo con tu colegio.', data: { field: 'packageCode' } })
  if (pkg.status !== 'active') throw createError({ statusCode: 400, statusMessage: 'Ese paquete ya no admite cuentas nuevas.', data: { field: 'packageCode' } })
  if (pkg.expiresAt && pkg.expiresAt < new Date()) throw createError({ statusCode: 400, statusMessage: 'El código de paquete ya venció.', data: { field: 'packageCode' } })
  if (pkg.maxAccounts) {
    const [used] = await db.select({ n: count() }).from(profiles).where(and(eq(profiles.packageId, pkg.id)))
    if ((used?.n ?? 0) >= pkg.maxAccounts) throw createError({ statusCode: 400, statusMessage: 'El paquete ya no tiene cupos disponibles.', data: { field: 'packageCode' } })
  }
  return pkg
}
