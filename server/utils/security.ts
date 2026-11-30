import { createHash, randomBytes } from 'node:crypto'

/** Token aleatorio de 32 bytes en base64url: se envía al usuario; en BD solo se guarda su SHA-256. */
export const randomToken = () => randomBytes(32).toString('base64url')

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')

export const normalizeEmail = (email: string) => email.trim().toLowerCase()

export const minutesFromNow = (min: number) => new Date(Date.now() + min * 60_000)
