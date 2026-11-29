import { sql } from 'drizzle-orm'
import {
  char,
  check,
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
 * - Contraseñas: hash argon2id.
 * - Tokens (sesión, verificación, recuperación): solo SHA-256 del token.
 */

const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })

export const users = mysqlTable(
  'users',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    email: varchar('email', { length: 254 }).notNull(),
    emailVerifiedAt: dt('email_verified_at'),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
    status: mysqlEnum('status', ['pending', 'active', 'suspended', 'deleted']).notNull().default('pending'),
    lastLoginAt: dt('last_login_at'),
    deletedAt: dt('deleted_at'),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_users_public_id').on(t.publicId),
    uniqueIndex('uq_users_email').on(t.email),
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
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_sessions_token_hash').on(t.tokenHash), index('idx_sessions_user_expires').on(t.userId, t.expiresAt)],
)

/** Tokens de un solo uso: verificación de correo y recuperación de contraseña. */
const oneTimeToken = (name: string) =>
  mysqlTable(
    name,
    {
      id: id(),
      userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
      tokenHash: char('token_hash', { length: 64 }).notNull(),
      expiresAt: dt('expires_at').notNull(),
      usedAt: dt('used_at'),
      ...timestamps,
    },
    (t) => [uniqueIndex(`uq_${name}_token_hash`).on(t.tokenHash), index(`idx_${name}_user`).on(t.userId)],
  )

export const emailVerificationTokens = oneTimeToken('email_verification_tokens')
export const passwordResetTokens = oneTimeToken('password_reset_tokens')

export const emailChangeRequests = mysqlTable(
  'email_change_requests',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    newEmail: varchar('new_email', { length: 254 }).notNull(),
    tokenHash: char('token_hash', { length: 64 }).notNull(),
    expiresAt: dt('expires_at').notNull(),
    usedAt: dt('used_at'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_email_change_requests_token_hash').on(t.tokenHash), index('idx_email_change_requests_user').on(t.userId)],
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
