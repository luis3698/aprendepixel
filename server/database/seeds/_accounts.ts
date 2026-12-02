/**
 * Utilidades de los scripts de cuentas: Firebase Admin fuera de Nuxt y creación de la cuenta local enlazada.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import mysql from 'mysql2/promise'
import { ulid } from 'ulid'
import * as s from '../schema'
import { CONSENT_VERSION } from '../../../shared/utils/validation'

export const usingEmulator = () => !!process.env.NUXT_FIREBASE_AUTH_EMULATOR_HOST

export function adminAuth() {
  const projectId = process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'demo-aprendepixel'
  if (usingEmulator()) {
    process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.NUXT_FIREBASE_AUTH_EMULATOR_HOST
    return getAuth(getApps()[0] ?? initializeApp({ projectId }))
  }
  const file = process.env.NUXT_FIREBASE_SERVICE_ACCOUNT_FILE
  const raw = process.env.NUXT_FIREBASE_SERVICE_ACCOUNT || (file ? readFileSync(resolve(file), 'utf8') : '')
  if (!raw) throw new Error('Falta la cuenta de servicio: NUXT_FIREBASE_SERVICE_ACCOUNT_FILE (o el emulador con NUXT_FIREBASE_AUTH_EMULATOR_HOST).')
  return getAuth(getApps()[0] ?? initializeApp({ credential: cert(JSON.parse(raw)), projectId }))
}

export function openDb() {
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  return { pool, db: drizzle(pool, { schema: s, mode: 'default' }) }
}

type Db = ReturnType<typeof openDb>['db']
type Role = (typeof s.roles.code.enumValues)[number]

/** Devuelve `base` o, si ya existe, `base 2`, `base 3`… (máximo 30 caracteres, como el alias del perfil). */
async function uniqueAlias(db: Db, base: string) {
  for (let n = 1; n < 1000; n++) {
    const suffix = n === 1 ? '' : ` ${n}`
    const candidate = base.slice(0, 30 - suffix.length) + suffix
    const [taken] = await db.select({ id: s.profiles.userId }).from(s.profiles).where(eq(s.profiles.alias, candidate))
    if (!taken) return candidate
  }
  throw new Error('No se pudo encontrar un alias libre.')
}

/**
 * Crea la cuenta en Firebase con el correo ya verificado y la cuenta local enlazada, con sus roles y perfil.
 * Si el correo YA tiene cuenta (en Firebase o local), se niega salvo `force`: así nadie puede registrar antes
 * un correo para quedarse con los permisos que luego se le den. Con `force`, la cuenta de Firebase se recrea
 * (nueva contraseña, nuevo uid) y se cierran todas las sesiones abiertas de esa cuenta.
 */
export async function ensureAccount(db: Db, opts: { email: string; password: string; alias: string; roles: Role[]; force?: boolean }) {
  const auth = adminAuth()
  const email = opts.email.trim().toLowerCase()
  const existingFb = await auth.getUserByEmail(email).catch(() => null)
  let [user] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, email))
  if ((existingFb || user) && !opts.force) {
    throw new Error(`El correo ${email} ya tiene una cuenta. Si estás seguro de que es tuya, repite el comando con --forzar.`)
  }
  // El alias es único: si ya lo usa otra cuenta se le agrega un número (antes la cuenta quedaba a medias).
  const alias = user ? opts.alias : await uniqueAlias(db, opts.alias)
  if (existingFb) await auth.deleteUser(existingFb.uid)
  const fbUser = await auth.createUser({ email, password: opts.password, emailVerified: true })
  if (user) await db.update(s.sessions).set({ revokedAt: new Date() }).where(eq(s.sessions.userId, user.id))
  const now = new Date()
  if (!user) {
    const [res] = await db.insert(s.users).values({ publicId: ulid(), firebaseUid: fbUser.uid, email, status: 'active', emailVerifiedAt: now }).$returningId()
    user = { id: res!.id }
    const isStudent = opts.roles.includes('student')
    await db.insert(s.profiles).values({ userId: user.id, alias, onboardingCompletedAt: isStudent ? null : now })
    await db.insert(s.consents).values([
      { userId: user.id, type: 'terms', version: CONSENT_VERSION, grantedAt: now },
      { userId: user.id, type: 'privacy', version: CONSENT_VERSION, grantedAt: now },
    ])
  } else {
    await db.update(s.users).set({ firebaseUid: fbUser.uid, status: 'active', emailVerifiedAt: now }).where(eq(s.users.id, user.id))
  }
  const roleRows = await db.select().from(s.roles)
  for (const code of opts.roles) {
    const r = roleRows.find((x) => x.code === code)!
    await db.insert(s.userRoles).values({ userId: user.id, roleId: r.id }).onDuplicateKeyUpdate({ set: { roleId: r.id } })
  }
  return user.id
}
