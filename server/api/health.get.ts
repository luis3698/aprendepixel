import { sql } from 'drizzle-orm'

/** GET /api/health → indica si el servidor y la base de datos responden. */
export default defineEventHandler(async () => {
  try {
    await useDb().execute(sql`SELECT 1`)
    return { status: 'ok', database: 'conectada' }
  } catch {
    return { status: 'degradado', database: 'sin conexión' }
  }
})
