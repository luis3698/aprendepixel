import { sql } from 'drizzle-orm'
import {
  boolean,
  char,
  check,
  date,
  decimal,
  datetime,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  tinyint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { assessments, questions } from './assessment'
import { courses, lessons, glossaryTerms } from './catalog'
import { users } from './identity'
import { subjectAreas } from './reference'

/** Dominio: progreso del estudiante. Intentos y respuestas son hechos append-only. */

const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })

export const enrollments = mysqlTable(
  'enrollments',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    startedAt: dt('started_at').notNull(),
    completedAt: dt('completed_at'),
    lastLessonId: fk('last_lesson_id').references(() => lessons.id, { onDelete: 'set null' }),
    lastActivityAt: dt('last_activity_at').notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_enrollments_user_course').on(t.userId, t.courseId), index('idx_enrollments_user_activity').on(t.userId, t.lastActivityAt)],
)

export const lessonProgress = mysqlTable(
  'lesson_progress',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    lessonId: fk('lesson_id').notNull().references(() => lessons.id, { onDelete: 'cascade' }),
    status: mysqlEnum('status', ['in_progress', 'completed']).notNull().default('in_progress'),
    startedAt: dt('started_at').notNull(),
    completedAt: dt('completed_at'),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_lesson_progress', columns: [t.userId, t.lessonId] }),
    check('chk_lesson_progress_completed', sql`${t.status} <> 'completed' OR ${t.completedAt} IS NOT NULL`),
  ],
)

export const assessmentAttempts = mysqlTable(
  'assessment_attempts',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    assessmentId: fk('assessment_id').notNull().references(() => assessments.id, { onDelete: 'cascade' }),
    status: mysqlEnum('status', ['in_progress', 'submitted']).notNull().default('in_progress'),
    startedAt: dt('started_at').notNull(),
    submittedAt: dt('submitted_at'),
    score: smallint('score', { unsigned: true }),
    maxScore: smallint('max_score', { unsigned: true }),
    passed: boolean('passed'),
    scoringVersion: varchar('scoring_version', { length: 20 }).notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_assessment_attempts_public_id').on(t.publicId),
    index('idx_assessment_attempts_user_assessment').on(t.userId, t.assessmentId, t.status),
    check('chk_assessment_attempts_submitted', sql`${t.status} <> 'submitted' OR (${t.submittedAt} IS NOT NULL AND ${t.score} IS NOT NULL)`),
  ],
)

/** Cola de repaso espaciado (Leitner): una fila por estudiante y pregunta pendiente de dominar. */
export const reviewItems = mysqlTable(
  'review_items',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    box: tinyint('box', { unsigned: true }).notNull().default(1),
    dueDate: date('due_date', { mode: 'string' }).notNull(),
    timesCorrect: smallint('times_correct', { unsigned: true }).notNull().default(0),
    timesWrong: smallint('times_wrong', { unsigned: true }).notNull().default(1),
    lastReviewedAt: dt('last_reviewed_at'),
    masteredAt: dt('mastered_at'),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_review_items', columns: [t.userId, t.questionId] }),
    index('idx_review_items_user_due').on(t.userId, t.masteredAt, t.dueDate),
    check('chk_review_items_box', sql`${t.box} BETWEEN 1 AND 5`),
  ],
)

/**
 * Tarjetas de memoria: términos del glosario de los cursos del estudiante, con repaso espaciado (cajas 1 a 5,
 * los mismos intervalos que el repaso de preguntas). El estudiante se autoevalúa: «Lo sabía» / «Aún no».
 */
export const flashcardProgress = mysqlTable(
  'flashcard_progress',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    termId: fk('term_id').notNull().references(() => glossaryTerms.id, { onDelete: 'cascade' }),
    box: tinyint('box', { unsigned: true }).notNull().default(1),
    dueDate: date('due_date', { mode: 'string' }).notNull(),
    timesKnown: smallint('times_known', { unsigned: true }).notNull().default(0),
    timesForgot: smallint('times_forgot', { unsigned: true }).notNull().default(0),
    lastReviewedAt: dt('last_reviewed_at').notNull(),
    masteredAt: dt('mastered_at'),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_flashcard_progress', columns: [t.userId, t.termId] }),
    index('idx_flashcard_progress_user_due').on(t.userId, t.masteredAt, t.dueDate),
  ],
)

export const attemptAnswers = mysqlTable(
  'attempt_answers',
  {
    id: id(),
    attemptId: fk('attempt_id').notNull().references(() => assessmentAttempts.id, { onDelete: 'cascade' }),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    /** Respuesta del estudiante validada con Zod según el tipo de pregunta. */
    responseJson: json('response_json').notNull(),
    isCorrect: boolean('is_correct').notNull(),
    pointsAwarded: smallint('points_awarded', { unsigned: true }).notNull(),
    tryNumber: smallint('try_number', { unsigned: true }).notNull().default(1),
    /** Simulacros: tiempo aproximado dedicado a la pregunta (ms) y cuántas veces se cambió la respuesta. */
    timeMs: int('time_ms', { unsigned: true }),
    answerChanges: smallint('answer_changes', { unsigned: true }),
    answeredAt: dt('answered_at').notNull(),
    ...timestamps,
  },
  (t) => [index('idx_attempt_answers_attempt_question').on(t.attemptId, t.questionId)],
)

/**
 * Certificados internos de curso completado (no son documentos oficiales).
 * Uno por persona y curso; el código permite verificarlo sin exponer datos personales (solo el alias).
 */
export const courseCertificates = mysqlTable(
  'course_certificates',
  {
    id: id(),
    code: char('code', { length: 10 }).notNull(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    completedAt: dt('completed_at').notNull(),
    issuedAt: dt('issued_at').notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_course_certificates_code').on(t.code),
    uniqueIndex('uq_course_certificates_user_course').on(t.userId, t.courseId),
  ],
)

/** Nivel estimado (1–5) de cada estudiante por área en la práctica adaptativa (proyección recalculable). */
export const adaptiveSkills = mysqlTable(
  'adaptive_skills',
  {
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    areaId: fk('area_id').notNull().references(() => subjectAreas.id, { onDelete: 'restrict' }),
    rating: decimal('rating', { precision: 3, scale: 2 }).notNull(),
    answered: smallint('answered', { unsigned: true }).notNull().default(0),
    correct: smallint('correct', { unsigned: true }).notNull().default(0),
    ...timestamps,
  },
  (t) => [
    primaryKey({ name: 'pk_adaptive_skills', columns: [t.userId, t.areaId] }),
    check('chk_adaptive_skills_rating', sql`${t.rating} BETWEEN 1 AND 5`),
  ],
)

/** Respuestas de la práctica adaptativa (append-only): base del nivel y de qué preguntas ya vio. */
export const adaptiveAnswers = mysqlTable(
  'adaptive_answers',
  {
    id: id(),
    userId: fk('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    questionId: fk('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
    areaId: fk('area_id').notNull().references(() => subjectAreas.id, { onDelete: 'restrict' }),
    difficulty: tinyint('difficulty', { unsigned: true }).notNull(),
    isCorrect: boolean('is_correct').notNull(),
    ratingBefore: decimal('rating_before', { precision: 3, scale: 2 }).notNull(),
    ratingAfter: decimal('rating_after', { precision: 3, scale: 2 }).notNull(),
    answeredAt: dt('answered_at').notNull(),
  },
  (t) => [
    index('idx_adaptive_answers_user_area').on(t.userId, t.areaId, t.answeredAt),
    index('idx_adaptive_answers_user_question').on(t.userId, t.questionId),
  ],
)
