import { createHash, randomBytes } from 'node:crypto'
import { hash, verify } from '@node-rs/argon2'

/** Parámetros argon2id recomendados por OWASP (m=19 MiB, t=2, p=1). */
const ARGON_OPTS = { memoryCost: 19456, timeCost: 2, parallelism: 1 } as const

export const hashPassword = (password: string) => hash(password, ARGON_OPTS)

/** Hash ficticio para igualar tiempos cuando el correo no existe (evita enumeración por tiempo). */
let dummyHash: Promise<string> | undefined
export async function verifyPassword(passwordHash: string | null, password: string) {
  if (!passwordHash) {
    dummyHash ??= hash('contraseña-ficticia-para-tiempos', ARGON_OPTS)
    await verify(await dummyHash, password).catch(() => false)
    return false
  }
  return verify(passwordHash, password).catch(() => false)
}

/** Token aleatorio de 32 bytes en base64url: se envía al usuario; en BD solo se guarda su SHA-256. */
export const randomToken = () => randomBytes(32).toString('base64url')

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')

export const normalizeEmail = (email: string) => email.trim().toLowerCase()

export const minutesFromNow = (min: number) => new Date(Date.now() + min * 60_000)
