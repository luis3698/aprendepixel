import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from '../database/schema'

function createDb(uri: string) {
  const pool = mysql.createPool({ uri, connectionLimit: 10, timezone: 'Z' })
  return drizzle(pool, { schema, mode: 'default' })
}

let _db: ReturnType<typeof createDb> | undefined

/** Conexión única (pool) a MySQL, disponible en todas las rutas del servidor como `useDb()`. */
export function useDb(): ReturnType<typeof createDb> {
  if (!_db) {
    const { databaseUrl } = useRuntimeConfig()
    if (!databaseUrl) {
      throw createError({ statusCode: 500, statusMessage: 'Falta NUXT_DATABASE_URL en .env' })
    }
    _db = createDb(databaseUrl)
  }
  return _db
}
