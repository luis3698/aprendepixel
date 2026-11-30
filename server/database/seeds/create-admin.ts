/**
 * Crea (o actualiza) la cuenta de ADMINISTRACIÓN, con roles admin y editor.
 * Uso: npm run admin:crear -- correo@dominio.com [contraseña] [--forzar]
 * - Si el correo ya tiene cuenta, hay que agregar --forzar (se recrea su acceso y se cierran sus sesiones).
 * - Si no se da contraseña, se genera una segura y se muestra UNA sola vez en esta terminal.
 * - Funciona con el emulador (desarrollo) o con el proyecto real de Firebase (cuenta de servicio en .env).
 */
import { randomBytes } from 'node:crypto'
import { ensureAccount, openDb, usingEmulator } from './_accounts'

async function main() {
  const args = process.argv.slice(2)
  const force = args.includes('--forzar')
  const [email, given] = args.filter((a) => a !== '--forzar')
  if (!email || !email.includes('@')) {
    console.error('Uso: npm run admin:crear -- <correo> [contraseña] [--forzar]')
    process.exit(1)
  }
  const password = given ?? `Ap-${randomBytes(9).toString('base64url')}9`
  if (password.length < 8 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
    console.error('La contraseña debe tener al menos 8 caracteres, letras y al menos un número.')
    process.exit(1)
  }
  const { pool, db } = openDb()
  await ensureAccount(db, { email, password, alias: 'Administrador', roles: ['admin', 'editor'], force })
  console.log(`✓ Cuenta de administración lista: ${email} (${usingEmulator() ? 'emulador de Firebase' : 'Firebase'})`)
  if (!given) console.log(`  Contraseña generada (guárdala ahora, no se volverá a mostrar): ${password}`)
  console.log('  Entra en /admin')
  await pool.end()
}

main().catch((e) => {
  console.error(e?.message ?? e)
  process.exit(1)
})
