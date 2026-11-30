import { sql } from 'drizzle-orm'
import {
  char,
  check,
  date,
  datetime,
  index,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'

/**
 * Dominio: identidad y seguridad.
 * Regla de oro: nunca se guardan contraseñas ni tokens en claro.
 * - Contraseñas, verificación de correo y recuperación: las maneja Firebase Authentication (aquí solo el uid).
 * - Tokens de sesión propios: solo el SHA-256 del token.
 */

const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })

export const users = mysqlTable(
  'users',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    email: varchar('email', { length: 254 }).notNull(),
    /** Identificador de la cuenta en Firebase Authentication (las contraseñas viven en Firebase, nunca aquí). */
    firebaseUid: varchar('firebase_uid', { length: 128 }).notNull(),
    emailVerifiedAt: dt('email_verified_at'),
    /**
     * Última vez que Firebase invalidó los tokens de la cuenta (cambio de contraseña o de correo).
     * Si cambia, se cierran todas las sesiones propias abiertas antes.
     */
    credentialsValidSince: dt('credentials_valid_since'),
    status: mysqlEnum('status', ['pending', 'active', 'suspended', 'deleted']).notNull().default('pending'),
    lastLoginAt: dt('last_login_at'),
    deletedAt: dt('deleted_at'),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_users_public_id').on(t.publicId),
    uniqueIndex('uq_users_email').on(t.email),
    uniqueIndex('uq_users_firebase_uid').on(t.firebaseUid),
    index('idx_users_status').on(t.status),
  ],
)

export const roles = mysqlTable(
  'roles',
  {
    id: id(),
    code: mysqlEnum('code', ['student', 'teacher', 'guardian', 'editor', 'admin']).notNull(),
    name: varchar('name', { length: 60 }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_roles_code').on(t.code)],
)

export const userRoles = mysqlTable(
  'user_roles',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    roleId: fk('role_id').notNull().references(() => roles.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_user_roles', columns: [t.userId, t.roleId] })],
)

export const sessions = mysqlTable(
  'sessions',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    tokenHash: char('token_hash', { length: 64 }).notNull(),
    ipHash: char('ip_hash', { length: 64 }),
    userAgent: varchar('user_agent', { length: 255 }),
    expiresAt: dt('expires_at').notNull(),
    revokedAt: dt('revoked_at'),
    /** Última actividad (se actualiza como máximo una vez por minuto): usuarios conectados ahora. */
    lastSeenAt: dt('last_seen_at'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_sessions_token_hash').on(t.tokenHash), index('idx_sessions_user_expires').on(t.userId, t.expiresAt)],
)

/** Cuentas activas por día (fecha de Colombia), para el tablero: activos diarios y semanales por rol y colegio. */
export const dailyActiveUsers = mysqlTable(
  'daily_active_users',
  {
    activityDate: date('activity_date', { mode: 'string' }).notNull(),
    userId: fk('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_daily_active_users', columns: [t.activityDate, t.userId] }), index('idx_daily_active_users_user').on(t.userId)],
)

/** Límite de intentos (login, registro, recuperación) por clave anónima (hash de IP o correo). */
export const authRateLimits = mysqlTable(
  'auth_rate_limits',
  {
    id: id(),
    keyHash: char('key_hash', { length: 64 }).notNull(),
    action: mysqlEnum('action', ['login', 'register', 'check_email', 'password_reset', 'verify_resend', 'join_code', 'guardian_code', 'question_report']).notNull(),
    attempts: smallint('attempts', { unsigned: true }).notNull().default(0),
    windowStart: dt('window_start').notNull(),
    blockedUntil: dt('blocked_until'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_auth_rate_limits_key_action').on(t.keyHash, t.action)],
)

/** Consentimientos versionados (términos, privacidad, ranking público, acudiente). */
export const consents = mysqlTable(
  'consents',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    type: mysqlEnum('type', ['terms', 'privacy', 'ranking_public', 'guardian']).notNull(),
    version: varchar('version', { length: 20 }).notNull(),
    grantedAt: dt('granted_at').notNull(),
    revokedAt: dt('revoked_at'),
    grantedByUserId: fk('granted_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [index('idx_consents_user_type').on(t.userId, t.type)],
)

export const accountDeletionRequests = mysqlTable(
  'account_deletion_requests',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    status: mysqlEnum('status', ['pending', 'processing', 'completed', 'cancelled']).notNull().default('pending'),
    requestedAt: dt('requested_at').notNull(),
    processedAt: dt('processed_at'),
    ...timestamps,
  },
  (t) => [
    index('idx_account_deletion_requests_status').on(t.status),
    check('chk_account_deletion_processed', sql`${t.status} <> 'completed' OR ${t.processedAt} IS NOT NULL`),
  ],
)
