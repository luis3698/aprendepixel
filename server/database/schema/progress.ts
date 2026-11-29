import { sql } from 'drizzle-orm'
import {
  boolean,
  char,
  check,
  datetime,
  index,
  json,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  smallint,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { assessments, questions } from './assessment'
import { courses, lessons } from './catalog'
import { users } from './identity'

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
    answeredAt: dt('answered_at').notNull(),
    ...timestamps,
  },
  (t) => [index('idx_attempt_answers_attempt_question').on(t.attemptId, t.questionId)],
)
