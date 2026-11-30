import { datetime, index, int, mysqlEnum, mysqlTable, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { users } from './identity'

/**
 * Dominio: notificaciones push (Firebase Cloud Messaging).
 * Un usuario puede tener varios dispositivos; cada navegador que aceptó las notificaciones deja su token.
 */
const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })

export const pushTokens = mysqlTable(
  'push_tokens',
  {
    id: id(),
    userId: fk('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    token: varchar('token', { length: 512 }).notNull(),
    userAgent: varchar('user_agent', { length: 255 }),
    lastSeenAt: dt('last_seen_at').notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_push_tokens_token').on(t.token), index('idx_push_tokens_user').on(t.userId)],
)

/** Historial de avisos enviados por el administrador. */
export const pushBroadcasts = mysqlTable(
  'push_broadcasts',
  {
    id: id(),
    title: varchar('title', { length: 80 }).notNull(),
    body: varchar('body', { length: 240 }).notNull(),
    link: varchar('link', { length: 200 }),
    audience: mysqlEnum('audience', ['all', 'role', 'school', 'package']).notNull(),
    audienceValue: varchar('audience_value', { length: 40 }),
    recipients: int('recipients', { unsigned: true }).notNull().default(0),
    delivered: int('delivered', { unsigned: true }).notNull().default(0),
    failed: int('failed', { unsigned: true }).notNull().default(0),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [index('idx_push_broadcasts_created').on(t.createdAt)],
)
