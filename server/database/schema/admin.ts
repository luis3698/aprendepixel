import { sql } from 'drizzle-orm'
import { boolean, char, check, datetime, index, json, mysqlEnum, mysqlTable, text, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { assessments } from './assessment'
import { courses, learningPaths } from './catalog'
import { users } from './identity'
import { schools } from './profile'
import { grades } from './reference'

/**
 * Dominio: administración de contenido.
 */

export const CONTENT_KINDS = ['course', 'test', 'path'] as const

/**
 * Contenido creado o editado en el sitio de administración (fuente de verdad en formato JSON,
 * el mismo de los archivos de content/). El script de archivos no toca estas claves.
 */
export const adminContent = mysqlTable(
  'admin_content',
  {
    id: id(),
    kind: mysqlEnum('kind', CONTENT_KINDS).notNull(),
    /** slug del curso o ruta, o clave de la prueba. */
    key: varchar('key', { length: 120 }).notNull(),
    data: json('data').notNull(),
    updatedByUserId: fk('updated_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_admin_content_kind_key').on(t.kind, t.key)],
)

/**
 * Público de un contenido personalizado: si un curso, ruta o prueba tiene filas aquí, SOLO lo ven
 * los estudiantes que coinciden con alguna (colegio y/o grado; NULL = cualquiera). Sin filas = todos.
 */
export const contentAudiences = mysqlTable(
  'content_audiences',
  {
    id: id(),
    courseId: fk('course_id').references(() => courses.id, { onDelete: 'cascade' }),
    pathId: fk('path_id').references(() => learningPaths.id, { onDelete: 'cascade' }),
    assessmentId: fk('assessment_id').references(() => assessments.id, { onDelete: 'cascade' }),
    schoolId: fk('school_id').references(() => schools.id, { onDelete: 'cascade' }),
    gradeId: fk('grade_id').references(() => grades.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (t) => [
    index('idx_content_audiences_course').on(t.courseId),
    index('idx_content_audiences_path').on(t.pathId),
    index('idx_content_audiences_assessment').on(t.assessmentId),
    check(
      'chk_content_audiences_target',
      sql`(${t.courseId} IS NOT NULL) + (${t.pathId} IS NOT NULL) + (${t.assessmentId} IS NOT NULL) = 1`,
    ),
    check('chk_content_audiences_rule', sql`${t.schoolId} IS NOT NULL OR ${t.gradeId} IS NOT NULL`),
  ],
)

export const REQUEST_STATUSES = ['received', 'in_progress', 'delivered', 'rejected'] as const

/**
 * Solicitudes de contenido personalizado de un colegio (curso, ruta o simulacro para ciertos grados).
 * No guarda datos personales: solo el cargo de quien solicita.
 */
export const schoolContentRequests = mysqlTable(
  'school_content_requests',
  {
    id: id(),
    schoolId: fk('school_id')
      .notNull()
      .references(() => schools.id, { onDelete: 'restrict' }),
    requestedType: mysqlEnum('requested_type', CONTENT_KINDS).notNull(),
    /** Grados separados por coma, p. ej. «4,5». */
    gradeNumbers: varchar('grade_numbers', { length: 40 }).notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    description: text('description').notNull(),
    requesterRole: varchar('requester_role', { length: 120 }),
    status: mysqlEnum('status', REQUEST_STATUSES).notNull().default('received'),
    courseId: fk('course_id').references(() => courses.id, { onDelete: 'set null' }),
    pathId: fk('path_id').references(() => learningPaths.id, { onDelete: 'set null' }),
    assessmentId: fk('assessment_id').references(() => assessments.id, { onDelete: 'set null' }),
    notes: varchar('notes', { length: 1000 }),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [index('idx_school_content_requests_status').on(t.status, t.createdAt), index('idx_school_content_requests_school').on(t.schoolId)],
)

/**
 * Encuestas de satisfacción creadas en /admin/encuestas. Se muestran una vez a cada persona de la audiencia
 * (puede responder u omitir). Preguntas: NPS (0-10), escala (1-5) y texto.
 */
export const surveys = mysqlTable(
  'surveys',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    title: varchar('title', { length: 120 }).notNull(),
    intro: varchar('intro', { length: 255 }),
    audience: mysqlEnum('audience', ['all', 'student', 'teacher', 'guardian']).notNull(),
    /** [{ id, tipo: 'nps' | 'escala' | 'texto', texto, opcional? }] */
    questions: json('questions').notNull(),
    isActive: boolean('is_active').notNull().default(true),
    endsAt: datetime('ends_at', { mode: 'date', fsp: 3 }),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_surveys_public_id').on(t.publicId), index('idx_surveys_active').on(t.isActive, t.audience)],
)

export const surveyResponses = mysqlTable(
  'survey_responses',
  {
    id: id(),
    surveyId: fk('survey_id').notNull().references(() => surveys.id, { onDelete: 'cascade' }),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    /** Respuestas por id de pregunta; vacío si la persona omitió la encuesta. */
    answers: json('answers'),
    skipped: boolean('skipped').notNull().default(false),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_survey_responses_user').on(t.surveyId, t.userId)],
)
