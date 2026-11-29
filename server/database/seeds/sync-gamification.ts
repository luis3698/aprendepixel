/**
 * Recalcula la motivación (días activos, puntos, insignias, rachas) de todos los usuarios activos.
 * Idempotente. Uso: npm run gamification:sync
 */
import 'dotenv/config'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'
import { syncGamification } from '../../services/gamification'

async function main() {
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const users = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.status, 'active'))
  let points = 0
  for (const u of users) {
    const r = await syncGamification(db, u.id)
    points += r.pointsGained
  }
  console.log(`✓ Motivación sincronizada para ${users.length} usuario(s); ${points} puntos nuevos otorgados`)
  await pool.end()
}
main().catch((e) => { console.error(e); process.exit(1) })
