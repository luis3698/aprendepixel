import { sql } from 'drizzle-orm'
import {
  boolean,
  char,
  check,
  datetime,
  index,
  mysqlEnum,
  mysqlTable,
  smallint,
  tinyint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { users } from './identity'
import { grades, municipalities } from './reference'
import { badges } from './gamification'

/** Dominio: colegios (institución → sedes) y perfil del estudiante. */

export const schools = mysqlTable(
  'schools',
  {
    id: id(),
    /** Código DANE del establecimiento, si existe fuente oficial. */
    officialCode: varchar('official_code', { length: 20 }),
    name: varchar('name', { length: 255 }).notNull(),
    /** Nombre sin tildes/mayúsculas para búsqueda y deduplicación. */
    normalizedName: varchar('normalized_name', { length: 255 }).notNull(),
    municipalityId: fk('municipality_id').notNull().references(() => municipalities.id, { onDelete: 'restrict' }),
    sector: mysqlEnum('sector', ['oficial', 'privado']),
    status: mysqlEnum('status', ['active', 'closed', 'unverified']).notNull().default('active'),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_schools_official_code').on(t.officialCode),
    index('idx_schools_municipality_name').on(t.municipalityId, t.normalizedName),
  ],
)

export const schoolCampuses = mysqlTable(
  'school_campuses',
  {
    id: id(),
    schoolId: fk('school_id').notNull().references(() => schools.id, { onDelete: 'cascade' }),
    officialCode: varchar('official_code', { length: 20 }),
    name: varchar('name', { length: 255 }).notNull(),
    municipalityId: fk('municipality_id').notNull().references(() => municipalities.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_school_campuses_official_code').on(t.officialCode), index('idx_school_campuses_school').on(t.schoolId)],
)

/** Avatares pixel art disponibles (catálogo). */
export const avatars = mysqlTable(
  'avatars',
  {
    id: id(),
    code: varchar('code', { length: 40 }).notNull(),
    name: varchar('name', { length: 60 }).notNull(),
    isDefault: boolean('is_default').notNull().default(false),
    /** Insignia que lo desbloquea; NULL = disponible para todos. */
    unlockBadgeId: fk('unlock_badge_id').references(() => badges.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_avatars_code').on(t.code), index('idx_avatars_unlock_badge').on(t.unlockBadgeId)],
)

/**
 * Paquetes de cuentas: lotes que el administrador crea para un colegio (p. ej. «Colegio X 2026»).
 * Las cuentas se vinculan registrándose con el código del paquete o creándose en bloque desde /admin,
 * y se pueden bloquear o eliminar juntas. El colegio del paquete lo fija el administrador (es confiable).
 */
export const accountPackages = mysqlTable(
  'account_packages',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    code: char('code', { length: 10 }).notNull(),
    schoolId: fk('school_id').references(() => schools.id, { onDelete: 'set null' }),
    /** Máximo de cuentas (NULL = sin límite). */
    maxAccounts: smallint('max_accounts', { unsigned: true }),
    expiresAt: datetime('expires_at', { mode: 'date', fsp: 3 }),
    /** blocked: ya no admite registros nuevos con su código. */
    status: mysqlEnum('status', ['active', 'blocked']).notNull().default('active'),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_account_packages_public_id').on(t.publicId), uniqueIndex('uq_account_packages_code').on(t.code)],
)

/** Perfil 1:1 con users. Sin datos de contacto: solo lo necesario. */
export const profiles = mysqlTable(
  'profiles',
  {
    userId: fk('user_id')
      .primaryKey()
      .references(() => users.id, { onDelete: 'cascade' }),
    alias: varchar('alias', { length: 30 }).notNull(),
    avatarId: fk('avatar_id').references(() => avatars.id, { onDelete: 'set null' }),
    /** El nivel educativo se deriva del grado (grades.education_level_id); no se duplica aquí. */
    gradeId: fk('grade_id').references(() => grades.id, { onDelete: 'restrict' }),
    municipalityId: fk('municipality_id').references(() => municipalities.id, { onDelete: 'restrict' }),
    schoolId: fk('school_id').references(() => schools.id, { onDelete: 'set null' }),
    /** Paquete de cuentas al que pertenece (registro con código o creación en bloque). */
    packageId: fk('package_id').references(() => accountPackages.id, { onDelete: 'set null' }),
    rankingVisibility: mysqlEnum('ranking_visibility', ['private', 'school', 'public']).notNull().default('private'),
    textSize: tinyint('text_size', { unsigned: true }).notNull().default(100),
    highContrast: boolean('high_contrast').notNull().default(false),
    reducedMotion: boolean('reduced_motion').notNull().default(false),
    ttsEnabled: boolean('tts_enabled').notNull().default(false),
    /** Tema de colores: oscuro (por defecto), claro o según el sistema. */
    theme: mysqlEnum('theme', ['dark', 'light', 'system']).notNull().default('dark'),
    onboardingCompletedAt: datetime('onboarding_completed_at', { mode: 'date', fsp: 3 }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_profiles_alias').on(t.alias),
    index('idx_profiles_school').on(t.schoolId),
    index('idx_profiles_package').on(t.packageId),
    index('idx_profiles_municipality').on(t.municipalityId),
    check('chk_profiles_text_size', sql`${t.textSize} BETWEEN 80 AND 200`),
  ],
)

/** "No encuentro mi colegio": solicitudes para revisión manual (nunca crean colegios públicos automáticamente). */
export const schoolRequests = mysqlTable(
  'school_requests',
  {
    id: id(),
    userId: fk('user_id').references(() => users.id, { onDelete: 'set null' }),
    name: varchar('name', { length: 255 }).notNull(),
    municipalityId: fk('municipality_id').notNull().references(() => municipalities.id, { onDelete: 'restrict' }),
    status: mysqlEnum('status', ['pending', 'approved', 'rejected', 'duplicate']).notNull().default('pending'),
    resolvedSchoolId: fk('resolved_school_id').references(() => schools.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [index('idx_school_requests_status').on(t.status)],
)
