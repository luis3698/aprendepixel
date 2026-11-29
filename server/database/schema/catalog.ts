import { sql } from 'drizzle-orm'
import {
  boolean,
  char,
  check,
  datetime,
  index,
  mediumtext,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  text,
  tinyint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { dataSources, grades, subjectAreas } from './reference'
import { users } from './identity'

/**
 * Dominio: currículo y catálogo de cursos.
 * Las claves `key` vienen de los archivos de contenido (content/courses/*.json) y permiten
 * reimportar sin duplicar ni perder el progreso de los estudiantes.
 */

/** Competencias/evidencias asociadas a marcos oficiales (ICFES, MEN). */
export const competencies = mysqlTable(
  'competencies',
  {
    id: id(),
    areaId: fk('area_id').notNull().references(() => subjectAreas.id, { onDelete: 'restrict' }),
    code: varchar('code', { length: 60 }).notNull(),
    name: varchar('name', { length: 200 }).notNull(),
    description: text('description'),
    frameworkVersion: varchar('framework_version', { length: 150 }),
    sourceId: fk('source_id').references(() => dataSources.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_competencies_code').on(t.code), index('idx_competencies_area').on(t.areaId)],
)

export const courses = mysqlTable(
  'courses',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    slug: varchar('slug', { length: 120 }).notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    summary: varchar('summary', { length: 300 }).notNull(),
    descriptionMd: text('description_md').notNull(),
    areaId: fk('area_id').notNull().references(() => subjectAreas.id, { onDelete: 'restrict' }),
    difficulty: tinyint('difficulty', { unsigned: true }).notNull(),
    estimatedMinutes: smallint('estimated_minutes', { unsigned: true }).notNull(),
    status: mysqlEnum('status', ['draft', 'review', 'published', 'archived']).notNull().default('draft'),
    isDemo: boolean('is_demo').notNull().default(true),
    author: varchar('author', { length: 160 }).notNull(),
    license: varchar('license', { length: 120 }).notNull(),
    version: varchar('version', { length: 20 }).notNull(),
    reviewedAt: datetime('reviewed_at', { mode: 'date', fsp: 3 }),
    contentHash: char('content_hash', { length: 64 }).notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_courses_public_id').on(t.publicId),
    uniqueIndex('uq_courses_slug').on(t.slug),
    index('idx_courses_area_status').on(t.areaId, t.status),
    check('chk_courses_difficulty', sql`${t.difficulty} BETWEEN 1 AND 5`),
  ],
)

/** Objetivos de aprendizaje (lista ordenada; tabla hija en lugar de JSON → 1FN). */
export const courseObjectives = mysqlTable(
  'course_objectives',
  {
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    position: tinyint('position', { unsigned: true }).notNull(),
    text: varchar('text', { length: 300 }).notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_course_objectives', columns: [t.courseId, t.position] })],
)

export const courseGrades = mysqlTable(
  'course_grades',
  {
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    gradeId: fk('grade_id').notNull().references(() => grades.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_course_grades', columns: [t.courseId, t.gradeId] }), index('idx_course_grades_grade').on(t.gradeId)],
)

export const courseCompetencies = mysqlTable(
  'course_competencies',
  {
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    competencyId: fk('competency_id').notNull().references(() => competencies.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_course_competencies', columns: [t.courseId, t.competencyId] })],
)

export const coursePrerequisites = mysqlTable(
  'course_prerequisites',
  {
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    prerequisiteCourseId: fk('prerequisite_course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_course_prerequisites', columns: [t.courseId, t.prerequisiteCourseId] }),
    check('chk_course_prerequisites_not_self', sql`${t.courseId} <> ${t.prerequisiteCourseId}`),
  ],
)

/** Glosario del curso. Las lecciones muestran los términos que aparecen en su texto (sin enlazarlos a mano). */
export const glossaryTerms = mysqlTable(
  'glossary_terms',
  {
    id: id(),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    term: varchar('term', { length: 80 }).notNull(),
    /** Término sin tildes ni mayúsculas, para buscarlo dentro de las lecciones. */
    normalizedTerm: varchar('normalized_term', { length: 80 }).notNull(),
    definitionMd: text('definition_md').notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_glossary_terms_course_term').on(t.courseId, t.normalizedTerm)],
)

/** Rutas de aprendizaje: secuencias de cursos hacia una meta. */
export const learningPaths = mysqlTable(
  'learning_paths',
  {
    id: id(),
    slug: varchar('slug', { length: 120 }).notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    summary: varchar('summary', { length: 300 }).notNull(),
    descriptionMd: text('description_md').notNull(),
    sortOrder: tinyint('sort_order', { unsigned: true }).notNull().default(0),
    status: mysqlEnum('status', ['draft', 'published', 'archived']).notNull().default('published'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_learning_paths_slug').on(t.slug)],
)

export const learningPathCourses = mysqlTable(
  'learning_path_courses',
  {
    pathId: fk('path_id').notNull().references(() => learningPaths.id, { onDelete: 'cascade' }),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    position: tinyint('position', { unsigned: true }).notNull(),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_learning_path_courses', columns: [t.pathId, t.courseId] }),
    uniqueIndex('uq_learning_path_courses_position').on(t.pathId, t.position),
  ],
)

export const modules = mysqlTable(
  'modules',
  {
    id: id(),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    key: varchar('key', { length: 60 }).notNull(),
    position: tinyint('position', { unsigned: true }).notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    summary: varchar('summary', { length: 300 }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_modules_course_key').on(t.courseId, t.key), index('idx_modules_course_position').on(t.courseId, t.position)],
)

export const lessons = mysqlTable(
  'lessons',
  {
    id: id(),
    moduleId: fk('module_id').notNull().references(() => modules.id, { onDelete: 'cascade' }),
    key: varchar('key', { length: 60 }).notNull(),
    position: tinyint('position', { unsigned: true }).notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    contentMd: mediumtext('content_md').notNull(),
    estimatedMinutes: tinyint('estimated_minutes', { unsigned: true }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_lessons_module_key').on(t.moduleId, t.key), index('idx_lessons_module_position').on(t.moduleId, t.position)],
)

/** Estados editoriales de un curso (ver shared/utils/editorial.ts). */
export const COURSE_STATUSES = ['draft', 'review', 'published', 'archived'] as const

/**
 * Historial editorial de cada curso (append-only): quién lo movió de estado, cuándo y por qué.
 * from_status NULL = el curso se creó al importar el contenido. from = to = contenido reimportado.
 * Si se borra la cuenta de quien actuó, el evento se conserva sin autor (SET NULL).
 */
export const courseReviewEvents = mysqlTable(
  'course_review_events',
  {
    id: id(),
    courseId: fk('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    fromStatus: mysqlEnum('from_status', COURSE_STATUSES),
    toStatus: mysqlEnum('to_status', COURSE_STATUSES).notNull(),
    action: varchar('action', { length: 30 }).notNull(),
    actorUserId: fk('actor_user_id').references(() => users.id, { onDelete: 'set null' }),
    note: varchar('note', { length: 500 }),
    ...timestamps,
  },
  (t) => [index('idx_course_review_events_course').on(t.courseId, t.createdAt)],
)
