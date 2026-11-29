import { and, asc, eq, inArray, sql } from 'drizzle-orm'
import {
  assessmentAttempts,
  assessmentQuestions,
  assessments,
  courses,
  enrollments,
  lessonProgress,
  lessons,
  modules,
  questionNumericAnswers,
  questionOptions,
  questions,
  questionTextAnswers,
} from '../database/schema'
import type { AnswerKey } from './grading'

export const SCORING_VERSION = '2026.1'

export async function getPublishedCourse(slug: string) {
  const [c] = await useDb()
    .select()
    .from(courses)
    .where(and(eq(courses.slug, slug), eq(courses.status, 'published')))
    .limit(1)
  if (!c) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado.' })
  return c
}

export async function getAssessmentByKey(courseId: number, key: string) {
  const [a] = await useDb()
    .select()
    .from(assessments)
    .where(and(eq(assessments.courseId, courseId), eq(assessments.key, key)))
    .limit(1)
  if (!a) throw createError({ statusCode: 404, statusMessage: 'Evaluación no encontrada.' })
  return a
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

/** Preguntas de una evaluación en formato PÚBLICO: sin ninguna pista de la respuesta correcta. */
export async function getPublicQuestions(assessmentId: number) {
  const db = useDb()
  const rows = await db
    .select({ id: questions.id, publicId: questions.publicId, type: questions.type, stemMd: questions.stemMd, hintMd: questions.hintMd, points: assessmentQuestions.points })
    .from(assessmentQuestions)
    .innerJoin(questions, eq(questions.id, assessmentQuestions.questionId))
    .where(and(eq(assessmentQuestions.assessmentId, assessmentId), eq(questions.status, 'published')))
    .orderBy(asc(assessmentQuestions.position))
  if (!rows.length) return []
  const ids = rows.map((r) => r.id)
  const opts = await db
    .select({ questionId: questionOptions.questionId, key: questionOptions.key, labelMd: questionOptions.labelMd, matchKey: questionOptions.matchKey, position: questionOptions.position })
    .from(questionOptions)
    .where(inArray(questionOptions.questionId, ids))
    .orderBy(asc(questionOptions.position))
  const units = new Map(
    (await db.select({ questionId: questionNumericAnswers.questionId, unit: questionNumericAnswers.unit }).from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, ids))).map((u) => [u.questionId, u.unit]),
  )

  return rows.map((q) => {
    const own = opts.filter((o) => o.questionId === q.id)
    const base = { id: q.publicId, type: q.type, stemHtml: renderMd(q.stemMd), hintHtml: q.hintMd ? renderMd(q.hintMd) : null, points: q.points }
    switch (q.type) {
      case 'true_false':
        return { ...base, options: own.map((o) => ({ key: o.key, labelHtml: renderMdInline(o.labelMd) })) }
      case 'single_choice':
      case 'multi_choice':
        return { ...base, options: shuffle(own).map((o) => ({ key: o.key, labelHtml: renderMdInline(o.labelMd) })) }
      case 'ordering': {
        let order = shuffle(own)
        // Nunca mostrar los elementos ya ordenados.
        for (let i = 0; i < 5 && order.every((o, idx) => o.position === idx + 1); i++) order = shuffle(own)
        return { ...base, options: order.map((o) => ({ key: o.key, labelHtml: renderMdInline(o.labelMd) })) }
      }
      case 'matching':
        return {
          ...base,
          options: own.map((o) => ({ key: o.key, labelHtml: renderMdInline(o.labelMd) })),
          choices: shuffle(own.map((o) => o.matchKey!)),
        }
      case 'numeric':
        return { ...base, unit: units.get(q.id) ?? null }
      case 'short_text':
        return base
    }
  })
}

export type PublicQuestion = Awaited<ReturnType<typeof getPublicQuestions>>[number]

/** Carga las claves de respuesta (SOLO uso en servidor) indexadas por id interno de pregunta. */
export async function loadAnswerKeys(questionIds: number[]) {
  const db = useDb()
  const result = new Map<number, AnswerKey & { explanationMd: string; publicId: string }>()
  if (!questionIds.length) return result
  const [qs, opts, nums, texts] = await Promise.all([
    db.select().from(questions).where(inArray(questions.id, questionIds)),
    db.select().from(questionOptions).where(inArray(questionOptions.questionId, questionIds)),
    db.select().from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, questionIds)),
    db.select().from(questionTextAnswers).where(inArray(questionTextAnswers.questionId, questionIds)),
  ])
  for (const q of qs) {
    const n = nums.find((x) => x.questionId === q.id)
    result.set(q.id, {
      type: q.type,
      publicId: q.publicId,
      explanationMd: q.explanationMd,
      options: opts.filter((o) => o.questionId === q.id).map((o) => ({ key: o.key, isCorrect: o.isCorrect, matchKey: o.matchKey, correctPosition: o.correctPosition })),
      numeric: n ? { value: Number(n.value), tolerance: Number(n.tolerance) } : null,
      accepted: texts.filter((t) => t.questionId === q.id).map((t) => t.acceptedText),
    })
  }
  return result
}

/** Ids internos de las preguntas de una evaluación, indexados por public_id. */
export async function questionIdsByPublicId(assessmentId: number) {
  const rows = await useDb()
    .select({ id: questions.id, publicId: questions.publicId, points: assessmentQuestions.points })
    .from(assessmentQuestions)
    .innerJoin(questions, eq(questions.id, assessmentQuestions.questionId))
    .where(and(eq(assessmentQuestions.assessmentId, assessmentId), eq(questions.status, 'published')))
    .orderBy(asc(assessmentQuestions.position))
  return rows
}

/** Inscribe al estudiante (si no lo está) y registra la última lección vista. */
export async function touchEnrollment(userId: number, courseId: number, lessonId?: number) {
  const now = new Date()
  await useDb()
    .insert(enrollments)
    .values({ userId, courseId, startedAt: now, lastActivityAt: now, lastLessonId: lessonId ?? null })
    .onDuplicateKeyUpdate({
      set: { lastActivityAt: now, ...(lessonId ? { lastLessonId: lessonId } : {}) },
    })
}

/** El curso se completa con todas las lecciones terminadas y la evaluación final aprobada (si existe). */
export async function recomputeCourseCompletion(userId: number, courseId: number) {
  const db = useDb()
  const [{ total, done }] = (await db
    .select({
      total: sql<number>`COUNT(${lessons.id})`,
      done: sql<number>`COUNT(${lessonProgress.completedAt})`,
    })
    .from(lessons)
    .innerJoin(modules, eq(modules.id, lessons.moduleId))
    .leftJoin(lessonProgress, and(eq(lessonProgress.lessonId, lessons.id), eq(lessonProgress.userId, userId)))
    .where(eq(modules.courseId, courseId))) as [{ total: number; done: number }]

  const [final] = await db.select({ id: assessments.id }).from(assessments).where(and(eq(assessments.courseId, courseId), eq(assessments.type, 'final_exam')))
  let finalPassed = true
  if (final) {
    const [p] = await db
      .select({ id: assessmentAttempts.id })
      .from(assessmentAttempts)
      .where(and(eq(assessmentAttempts.userId, userId), eq(assessmentAttempts.assessmentId, final.id), eq(assessmentAttempts.passed, true)))
      .limit(1)
    finalPassed = !!p
  }
  const completed = Number(total) > 0 && Number(done) === Number(total) && finalPassed
  if (completed) {
    await db
      .update(enrollments)
      .set({ completedAt: new Date() })
      .where(and(eq(enrollments.userId, userId), eq(enrollments.courseId, courseId), sql`${enrollments.completedAt} IS NULL`))
  }
  return { totalLessons: Number(total), completedLessons: Number(done), finalPassed, completed }
}
