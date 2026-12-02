import { boolean, char, customType, datetime, foreignKey, index, int, json, mysqlEnum, mysqlTable, primaryKey, smallint, text, tinyint, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { courses, lessons } from './catalog'
import { users } from './identity'
import { schools } from './profile'

/**
 * Dominio: comunidad y operación del sitio.
 * Apuntes por lección, foro de preguntas por curso, plan de estudio con recordatorios,
 * anuncios, registro de auditoría de la administración y ajustes del sitio (p. ej. modo mantenimiento).
 */
const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })
const mediumBlob = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'mediumblob' })

/** Cuaderno de apuntes: una nota y frases resaltadas por persona y lección. */
export const lessonNotes = mysqlTable(
  'lesson_notes',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    lessonId: fk('lesson_id').notNull().references(() => lessons.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    highlights: json('highlights').$type<string[]>().notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_lesson_notes_user_lesson').on(t.userId, t.lessonId)],
)

/** Foro: preguntas por curso. */
export const forumThreads = mysqlTable(
  'forum_threads',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 140 }).notNull(),
    body: text('body').notNull(),
    status: mysqlEnum('status', ['visible', 'hidden']).notNull().default('visible'),
    resolved: boolean('resolved').notNull().default(false),
    replies: int('replies', { unsigned: true }).notNull().default(0),
    reports: smallint('reports', { unsigned: true }).notNull().default(0),
    lastActivityAt: dt('last_activity_at').notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_forum_threads_public_id').on(t.publicId), index('idx_forum_threads_course').on(t.courseId, t.lastActivityAt)],
)

/** Foro: respuestas. Las de docentes, editores o administración se marcan como respuesta del equipo. */
export const forumPosts = mysqlTable(
  'forum_posts',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    threadId: fk('thread_id').notNull().references(() => forumThreads.id, { onDelete: 'cascade' }),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    byStaff: boolean('by_staff').notNull().default(false),
    status: mysqlEnum('status', ['visible', 'hidden']).notNull().default('visible'),
    reports: smallint('reports', { unsigned: true }).notNull().default(0),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_forum_posts_public_id').on(t.publicId), index('idx_forum_posts_thread').on(t.threadId)],
)

/** Reportes del foro (una vez por persona y mensaje). */
export const forumReports = mysqlTable(
  'forum_reports',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    targetType: mysqlEnum('target_type', ['thread', 'post']).notNull(),
    targetId: fk('target_id').notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_forum_reports', columns: [t.userId, t.targetType, t.targetId] })],
)

/** Plan de estudio: a qué hora estudia cada día de la semana (0 = domingo … 6 = sábado). */
export const studyPlans = mysqlTable(
  'study_plans',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    weekday: tinyint('weekday', { unsigned: true }).notNull(),
    time: char('time', { length: 5 }).notNull(),
    minutes: smallint('minutes', { unsigned: true }).notNull().default(20),
    /** Último día (Colombia) en que se envió el recordatorio, para no repetirlo. */
    lastRemindedOn: char('last_reminded_on', { length: 10 }),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_study_plans', columns: [t.userId, t.weekday] }), index('idx_study_plans_slot').on(t.weekday, t.time)],
)

/** Anuncios visibles en el sitio (banner), para todos, un rol o un colegio, entre dos fechas. */
export const announcements = mysqlTable(
  'announcements',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    title: varchar('title', { length: 100 }).notNull(),
    body: varchar('body', { length: 400 }).notNull(),
    link: varchar('link', { length: 200 }),
    /** Portada opcional: id público de una fila de announcement_images. */
    imageId: char('image_id', { length: 26 }),
    tone: mysqlEnum('tone', ['info', 'success', 'warning']).notNull().default('info'),
    audience: mysqlEnum('audience', ['all', 'student', 'teacher', 'guardian', 'school']).notNull().default('all'),
    schoolId: fk('school_id'),
    startsAt: dt('starts_at').notNull(),
    endsAt: dt('ends_at'),
    active: boolean('active').notNull().default(true),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_announcements_public_id').on(t.publicId),
    index('idx_announcements_active').on(t.active, t.startsAt),
    foreignKey({ name: 'fk_announcements_school', columns: [t.schoolId], foreignColumns: [schools.id] }).onDelete('cascade'),
  ],
)

/** Portadas de los anuncios (PNG o JPG subidos por la administración), guardadas en la base de datos. */
export const announcementImages = mysqlTable(
  'announcement_images',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    mime: mysqlEnum('mime', ['image/png', 'image/jpeg']).notNull(),
    width: smallint('width', { unsigned: true }).notNull(),
    height: smallint('height', { unsigned: true }).notNull(),
    size: int('size', { unsigned: true }).notNull(),
    data: mediumBlob('data').notNull(),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_announcement_images_public_id').on(t.publicId)],
)

/** Registro de auditoría: qué hizo cada persona de la administración (sin contraseñas ni datos sensibles). */
export const auditLogs = mysqlTable(
  'audit_logs',
  {
    id: id(),
    actorUserId: fk('actor_user_id').references(() => users.id, { onDelete: 'set null' }),
    actorEmail: varchar('actor_email', { length: 254 }),
    action: varchar('action', { length: 60 }).notNull(),
    entityType: varchar('entity_type', { length: 40 }).notNull(),
    entityId: varchar('entity_id', { length: 64 }),
    summary: varchar('summary', { length: 400 }).notNull(),
    ...timestamps,
  },
  (t) => [index('idx_audit_logs_created').on(t.createdAt), index('idx_audit_logs_action').on(t.action)],
)

/** Ajustes del sitio (clave → valor en JSON), p. ej. «maintenance». */
export const siteSettings = mysqlTable('site_settings', {
  key: varchar('key', { length: 60 }).notNull().primaryKey(),
  value: json('value').notNull(),
  updatedByUserId: fk('updated_by_user_id').references(() => users.id, { onDelete: 'set null' }),
  ...timestamps,
})
