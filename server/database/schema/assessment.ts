import { sql } from 'drizzle-orm'
import {
  boolean,
  char,
  check,
  datetime,
  decimal,
  index,
  json,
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
import { competencies, courses, lessons, modules } from './catalog'
import { dataSources } from './reference'
import { users } from './identity'
import type { Widget } from '../../../shared/utils/widgets'

/**
 * Dominio: evaluación.
 * Las respuestas correctas (is_correct, match_key, correct_position, valores numéricos y textos aceptados)
 * nunca se envían al cliente antes de que el estudiante responda: la calificación es siempre en el servidor.
 */

export const QUESTION_TYPES = ['single_choice', 'multi_choice', 'true_false', 'matching', 'ordering', 'numeric', 'short_text'] as const

export const assessments = mysqlTable(
  'assessments',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    key: varchar('key', { length: 60 }).notNull(),
    type: mysqlEnum('type', ['practice', 'module_quiz', 'final_exam', 'diagnostic', 'mock_exam']).notNull(),
    courseId: fk('course_id').references(() => courses.id, { onDelete: 'cascade' }),
    moduleId: fk('module_id').references(() => modules.id, { onDelete: 'cascade' }),
    lessonId: fk('lesson_id').references(() => lessons.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 160 }).notNull(),
    descriptionMd: text('description_md'),
    timeLimitSeconds: smallint('time_limit_seconds', { unsigned: true }),
    passingScorePct: tinyint('passing_score_pct', { unsigned: true }).notNull().default(60),
    /** Rango de grados recomendado (pruebas independientes: diagnóstico y simulacros). */
    minGrade: tinyint('min_grade', { unsigned: true }),
    maxGrade: tinyint('max_grade', { unsigned: true }),
    /** Pruebas independientes: visibles para estudiantes solo si están publicadas (las creadas en /admin empiezan sin publicar). */
    isPublished: boolean('is_published').notNull().default(true),
    /** Clave solo para pruebas sin curso; permite exigir unicidad (MySQL admite varios NULL en un UNIQUE). */
    standaloneKey: varchar('standalone_key', { length: 60 }).generatedAlwaysAs(sql`(CASE WHEN course_id IS NULL THEN \`key\` END)`, { mode: 'virtual' }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_assessments_public_id').on(t.publicId),
    uniqueIndex('uq_assessments_course_key').on(t.courseId, t.key),
    uniqueIndex('uq_assessments_standalone_key').on(t.standaloneKey),
    check('chk_assessments_grades', sql`${t.minGrade} IS NULL OR (${t.minGrade} BETWEEN 1 AND 11 AND ${t.maxGrade} BETWEEN ${t.minGrade} AND 11)`),
    index('idx_assessments_lesson').on(t.lessonId),
    index('idx_assessments_module').on(t.moduleId),
    check('chk_assessments_passing', sql`${t.passingScorePct} BETWEEN 0 AND 100`),
    // Cada tipo cuelga del padre correcto.
    check(
      'chk_assessments_parent',
      sql`(${t.type} = 'practice' AND ${t.lessonId} IS NOT NULL)
       OR (${t.type} = 'module_quiz' AND ${t.moduleId} IS NOT NULL AND ${t.lessonId} IS NULL)
       OR (${t.type} = 'final_exam' AND ${t.courseId} IS NOT NULL AND ${t.moduleId} IS NULL AND ${t.lessonId} IS NULL)
       OR (${t.type} IN ('diagnostic', 'mock_exam') AND ${t.moduleId} IS NULL AND ${t.lessonId} IS NULL)`,
    ),
  ],
)

export const questions = mysqlTable(
  'questions',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    /** Clave global estable: "<slug-curso>.<clave-pregunta>". */
    key: varchar('key', { length: 120 }).notNull(),
    type: mysqlEnum('type', QUESTION_TYPES).notNull(),
    stemMd: text('stem_md').notNull(),
    explanationMd: text('explanation_md').notNull(),
    hintMd: text('hint_md'),
    /** Ejercicio interactivo opcional (recta numérica, fracción con figura, gráfica). Nunca incluye la respuesta. */
    widget: json('widget').$type<Widget>(),
    difficulty: tinyint('difficulty', { unsigned: true }).notNull(),
    competencyId: fk('competency_id').references(() => competencies.id, { onDelete: 'restrict' }),
    sourceId: fk('source_id').references(() => dataSources.id, { onDelete: 'restrict' }),
    status: mysqlEnum('status', ['draft', 'published', 'retired']).notNull().default('published'),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_questions_public_id').on(t.publicId),
    uniqueIndex('uq_questions_key').on(t.key),
    index('idx_questions_competency').on(t.competencyId),
    check('chk_questions_difficulty', sql`${t.difficulty} BETWEEN 1 AND 5`),
  ],
)

/** Opciones de selección, V/F, emparejamiento (match_key) y ordenamiento (correct_position). */
export const questionOptions = mysqlTable(
  'question_options',
  {
    id: id(),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    key: varchar('key', { length: 10 }).notNull(),
    position: tinyint('position', { unsigned: true }).notNull(),
    labelMd: varchar('label_md', { length: 500 }).notNull(),
    isCorrect: boolean('is_correct').notNull().default(false),
    matchKey: varchar('match_key', { length: 255 }),
    correctPosition: tinyint('correct_position', { unsigned: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_question_options_question_key').on(t.questionId, t.key)],
)

export const questionNumericAnswers = mysqlTable('question_numeric_answers', {
  questionId: fk('question_id')
    .primaryKey()
    .references(() => questions.id, { onDelete: 'cascade' }),
  value: decimal('value', { precision: 14, scale: 4 }).notNull(),
  tolerance: decimal('tolerance', { precision: 14, scale: 4 }).notNull().default('0'),
  unit: varchar('unit', { length: 30 }),
  ...timestamps,
})

/** Respuestas cortas aceptadas, ya normalizadas (minúsculas, sin tildes ni espacios extra). */
export const questionTextAnswers = mysqlTable(
  'question_text_answers',
  {
    id: id(),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    acceptedText: varchar('accepted_text', { length: 255 }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_question_text_answers').on(t.questionId, t.acceptedText)],
)

export const assessmentQuestions = mysqlTable(
  'assessment_questions',
  {
    assessmentId: fk('assessment_id').notNull().references(() => assessments.id, { onDelete: 'cascade' }),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    position: tinyint('position', { unsigned: true }).notNull(),
    points: tinyint('points', { unsigned: true }).notNull().default(1),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_assessment_questions', columns: [t.assessmentId, t.questionId] }),
    index('idx_assessment_questions_position').on(t.assessmentId, t.position),
  ],
)

/** Motivos por los que alguien reporta una pregunta. */
export const QUESTION_REPORT_REASONS = ['wrong_answer', 'unclear', 'typo', 'inappropriate', 'other'] as const

/**
 * Reportes de errores en preguntas (cola de revisión de editores).
 * Si se borra la cuenta de quien reporta, el reporte se conserva de forma anónima (SET NULL).
 */
export const questionReports = mysqlTable(
  'question_reports',
  {
    id: id(),
    questionId: fk('question_id')
      .notNull()
      .references(() => questions.id, { onDelete: 'cascade' }),
    reporterUserId: fk('reporter_user_id').references(() => users.id, { onDelete: 'set null' }),
    reason: mysqlEnum('reason', QUESTION_REPORT_REASONS).notNull(),
    comment: varchar('comment', { length: 500 }),
    status: mysqlEnum('status', ['open', 'resolved', 'dismissed']).notNull().default('open'),
    resolutionNote: varchar('resolution_note', { length: 500 }),
    resolvedByUserId: fk('resolved_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    resolvedAt: datetime('resolved_at', { mode: 'date', fsp: 3 }),
    ...timestamps,
  },
  (t) => [
    index('idx_question_reports_status_created').on(t.status, t.createdAt),
    index('idx_question_reports_question').on(t.questionId, t.status),
    index('idx_question_reports_reporter').on(t.reporterUserId, t.questionId),
    check('chk_question_reports_resolution', sql`(${t.status} = 'open') = (${t.resolvedAt} IS NULL)`),
  ],
)
