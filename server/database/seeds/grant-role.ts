/**
 * Asigna (o quita) un rol a una cuenta existente. Solo para administración local.
 * Uso: npm run user:role -- correo@ejemplo.com editor
 *      npm run user:role -- correo@ejemplo.com editor --quitar
 */
import 'dotenv/config'
import { and, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'

const VALID = s.roles.code.enumValues

async function main() {
  const [email, role, flag] = process.argv.slice(2)
  if (!email || !role || !VALID.includes(role as never)) {
    console.error(`Uso: npm run user:role -- <correo> <${VALID.join('|')}> [--quitar]`)
    process.exit(1)
  }
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const [user] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, email.trim().toLowerCase()))
  const [r] = await db.select({ id: s.roles.id }).from(s.roles).where(eq(s.roles.code, role as (typeof VALID)[number]))
  if (!user || !r) {
    console.error('No existe una cuenta con ese correo.')
    process.exit(1)
  }
  if (flag === '--quitar') {
    await db.delete(s.userRoles).where(and(eq(s.userRoles.userId, user.id), eq(s.userRoles.roleId, r.id)))
    console.log(`✓ Rol ${role} retirado de ${email}`)
  } else {
    await db.insert(s.userRoles).ignore().values({ userId: user.id, roleId: r.id })
    console.log(`✓ Rol ${role} asignado a ${email}`)
  }
  await pool.end()
}
main().catch((e) => { console.error(e); process.exit(1) })
