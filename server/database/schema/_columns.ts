import { sql } from 'drizzle-orm'
import { bigint, datetime } from 'drizzle-orm/mysql-core'

/**
 * Columnas compartidas por todas las tablas.
 * - id: BIGINT UNSIGNED AUTO_INCREMENT (clave interna, nunca expuesta en URLs).
 * - created_at / updated_at: DATETIME(3) en UTC.
 */
export const id = () => bigint('id', { mode: 'number', unsigned: true }).autoincrement().primaryKey()

/** Referencia a otra tabla con el mismo tipo que `id`. */
export const fk = (name: string) => bigint(name, { mode: 'number', unsigned: true })

export const timestamps = {
  createdAt: datetime('created_at', { mode: 'date', fsp: 3 })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP(3)`),
  updatedAt: datetime('updated_at', { mode: 'date', fsp: 3 })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP(3)`)
    .$onUpdate(() => new Date()),
}
