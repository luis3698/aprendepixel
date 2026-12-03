import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  char,
  check,
  date,
  datetime,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  tinyint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { users } from './identity'

/**
 * Dominio: motivación (rachas, puntos, insignias, retos) y ranking.
 * Hechos append-only: activity_days y point_ledger. Rachas y totales se recalculan desde ellos.
 */

/** Días con actividad significativa (fecha de Colombia). Base de la racha. */
export const activityDays = mysqlTable(
  'activity_days',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    activityDate: date('activity_date', { mode: 'string' }).notNull(),
    qualifyingEvent: mysqlEnum('qualifying_event', ['lesson_completed', 'assessment_submitted']).notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_activity_days', columns: [t.userId, t.activityDate] }), index('idx_activity_days_date').on(t.activityDate)],
)

/** Proyección de la racha (recalculable desde activity_days con computeStreak). */
export const streaks = mysqlTable('streaks', {
  userId: fk('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  currentLength: smallint('current_length', { unsigned: true }).notNull().default(0),
  bestLength: smallint('best_length', { unsigned: true }).notNull().default(0),
  freezesAvailable: tinyint('freezes_available', { unsigned: true }).notNull().default(0),
  lastActivityDate: date('last_activity_date', { mode: 'string' }),
  ...timestamps,
})

/** Reglas de puntos publicadas y versionables. */
export const pointRules = mysqlTable(
  'point_rules',
  {
    id: id(),
    code: varchar('code', { length: 40 }).notNull(),
    description: varchar('description', { length: 255 }).notNull(),
    points: smallint('points', { unsigned: true }).notNull(),
    active: boolean('active').notNull().default(true),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_point_rules_code').on(t.code)],
)

/**
 * Libro de puntos (append-only). La restricción única impide otorgar dos veces
 * la misma regla por el mismo hecho (anti-repetición).
 */
export const pointLedger = mysqlTable(
  'point_ledger',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    ruleId: fk('rule_id').notNull().references(() => pointRules.id, { onDelete: 'restrict' }),
    points: smallint('points', { unsigned: true }).notNull(),
    sourceType: mysqlEnum('source_type', ['lesson', 'question', 'assessment', 'course', 'streak', 'challenge']).notNull(),
    /** Id del hecho que origina los puntos (lección, pregunta, evaluación, curso, fecha AAAAMMDD o semana AAAAWW). */
    sourceId: bigint('source_id', { mode: 'number', unsigned: true }).notNull(),
    awardedAt: datetime('awarded_at', { mode: 'date', fsp: 3 }).notNull(),
    /** Mes en hora de Colombia, para el ranking mensual. */
    periodMonth: char('period_month', { length: 7 }).notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_point_ledger_fact').on(t.userId, t.ruleId, t.sourceType, t.sourceId),
    index('idx_point_ledger_month_user').on(t.periodMonth, t.userId),
    index('idx_point_ledger_user_awarded').on(t.userId, t.awardedAt),
    check('chk_point_ledger_points', sql`${t.points} > 0`),
  ],
)

export const badges = mysqlTable(
  'badges',
  {
    id: id(),
    code: varchar('code', { length: 40 }).notNull(),
    name: varchar('name', { length: 80 }).notNull(),
    description: varchar('description', { length: 255 }).notNull(),
    icon: varchar('icon', { length: 20 }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_badges_code').on(t.code)],
)

export const userBadges = mysqlTable(
  'user_badges',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    badgeId: fk('badge_id').notNull().references(() => badges.id, { onDelete: 'restrict' }),
    awardedAt: datetime('awarded_at', { mode: 'date', fsp: 3 }).notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_user_badges', columns: [t.userId, t.badgeId] })],
)

/** Parámetros operativos (p. ej. umbral mínimo de participantes del ranking). */
/**
 * Ligas semanales: grupo de hasta 20 estudiantes de la misma liga por semana (lunes, hora de Colombia).
 * Los puntos de la semana se calculan desde point_ledger; al cerrar la semana se guardan puesto, puntos y resultado.
 */
export const leagueMembers = mysqlTable(
  'league_members',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    weekStart: date('week_start', { mode: 'string' }).notNull(),
    /** 0 Bronce … 4 Diamante. */
    tier: tinyint('tier', { unsigned: true }).notNull(),
    cohort: smallint('cohort', { unsigned: true }).notNull(),
    points: int('points', { unsigned: true }),
    finalRank: smallint('final_rank', { unsigned: true }),
    result: mysqlEnum('result', ['sube', 'queda', 'baja']),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_league_members', columns: [t.userId, t.weekStart] }), index('idx_league_members_cohort').on(t.weekStart, t.tier, t.cohort)],
)

export const appSettings = mysqlTable('app_settings', {
  key: varchar('key', { length: 60 }).primaryKey(),
  value: varchar('value', { length: 255 }).notNull(),
  description: varchar('description', { length: 255 }),
  ...timestamps,
})
