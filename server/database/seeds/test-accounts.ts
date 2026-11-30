/**
 * Cuentas de PRUEBA (estudiante, docentes, acudiente, editor) para probar en el EMULADOR de Firebase.
 * Uso: npm run usuarios:prueba   (lee tests/fixtures/demo-accounts.json)
 * Se niega a correr contra un proyecto real de Firebase.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ensureAccount, openDb, usingEmulator } from './_accounts'

type Fixture = { accounts: { email: string; alias: string; role: string; password: string }[] }

async function main() {
  if (!usingEmulator()) {
    console.error('Este script solo funciona con el emulador de Firebase (NUXT_FIREBASE_AUTH_EMULATOR_HOST).')
    process.exit(1)
  }
  const fixture = JSON.parse(readFileSync(join(process.cwd(), 'tests/fixtures/demo-accounts.json'), 'utf8')) as Fixture
  const { pool, db } = openDb()
  for (const a of fixture.accounts) {
    const roles = a.role.split('+') as ('student' | 'teacher' | 'guardian' | 'editor' | 'admin')[]
    // Son cuentas de prueba del emulador: se pueden recrear sin preguntar.
    await ensureAccount(db, { email: a.email, password: a.password, alias: a.alias, roles, force: true })
    console.log(`  ✓ ${a.email} (${a.role})`)
  }
  console.log(`✓ ${fixture.accounts.length} cuentas de prueba listas en el emulador`)
  await pool.end()
}

main().catch((e) => {
  console.error(e?.message ?? e)
  process.exit(1)
})
