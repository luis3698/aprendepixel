import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'

/**
 * Cifrado simétrico (AES-256-GCM) para datos pequeños que hay que poder volver a mostrar,
 * como el código permanente de acudientes. La clave viene de NUXT_ENCRYPTION_KEY (.env), nunca de la base de datos.
 * Formato guardado: «v1.<iv>.<tag>.<datos>» en base64url.
 */
function key(): Buffer | null {
  const raw = (useRuntimeConfig().encryptionKey as string) || ''
  if (raw.length < 32) return null
  // Se deriva una clave de 32 bytes de la frase o del valor hexadecimal configurado.
  return createHash('sha256').update(raw).digest()
}

export const canEncrypt = () => key() !== null

export function encryptText(plain: string): string {
  const k = key()
  if (!k) throw new Error('Falta NUXT_ENCRYPTION_KEY en el archivo .env.')
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', k, iv)
  const data = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  return ['v1', iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), data.toString('base64url')].join('.')
}

/** Devuelve el texto o null si no se puede descifrar (clave distinta o dato alterado). */
export function decryptText(box: string | null | undefined): string | null {
  const k = key()
  if (!k || !box) return null
  const [v, iv, tag, data] = box.split('.')
  if (v !== 'v1' || !iv || !tag || !data) return null
  try {
    const d = createDecipheriv('aes-256-gcm', k, Buffer.from(iv, 'base64url'))
    d.setAuthTag(Buffer.from(tag, 'base64url'))
    return Buffer.concat([d.update(Buffer.from(data, 'base64url')), d.final()]).toString('utf8')
  } catch {
    return null
  }
}
