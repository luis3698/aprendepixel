import { and, asc, count, desc, eq, inArray } from 'drizzle-orm'
import {
  assessmentQuestions,
  assessments,
  courseReviewEvents,
  lessons,
  modules,
  questionNumericAnswers,
  questionOptions,
  questionReports,
  questions,
  questionTextAnswers,
} from '../database/schema'
import { answerKeyProblems, type AnswerKey } from './grading'
import type { CourseCheck } from '../../shared/utils/editorial'

/**
 * Utilidades del panel de editores: revisiones automáticas de un curso y textos de respuesta.
 */

/** Respuesta correcta en texto legible (solo para editores; nunca para estudiantes). */
export async function answerSummaries(ids: number[]) {
  const out = new Map<number, string[]>()
  if (!ids.length) return out
  const db = useDb()
  const [opts, nums, texts] = await Promise.all([
    db.select().from(questionOptions).where(inArray(questionOptions.questionId, ids)).orderBy(asc(questionOptions.questionId), asc(questionOptions.position)),
    db.select().from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, ids)),
    db.select().from(questionTextAnswers).where(inArray(questionTextAnswers.questionId, ids)),
  ])
  const add = (id: number, line: string) => out.set(id, [...(out.get(id) ?? []), line])
  for (const o of opts) {
    if (o.matchKey) add(o.questionId, `${o.labelMd} → ${o.matchKey}`)
    else if (o.correctPosition != null) add(o.questionId, `${o.correctPosition}. ${o.labelMd}`)
    else add(o.questionId, `${o.isCorrect ? '✔' : '✘'} ${o.labelMd}`)
  }
  for (const n of nums) add(n.questionId, `= ${Number(n.value)}${Number(n.tolerance) ? ` (± ${Number(n.tolerance)})` : ''}`)
  for (const t of texts) add(t.questionId, `Aceptada: ${t.acceptedText}`)
  // El ordenamiento se muestra en el orden correcto.
  for (const [id, lines] of out) if (/^\d+\. /.test(lines[0] ?? '')) out.set(id, [...lines].sort((a, b) => parseInt(a) - parseInt(b)))
  return out
}

/**
 * Quién envió el curso a revisión por última vez (para la regla de los cuatro ojos).
 * Acepta la transacción en curso para leerlo mientras la fila del curso está bloqueada.
 */
export async function lastSubmitter(courseId: number, db: Pick<ReturnType<typeof useDb>, 'select'> = useDb()) {
  const [row] = await db
    .select({ actorUserId: courseReviewEvents.actorUserId })
    .from(courseReviewEvents)
    .where(and(eq(courseReviewEvents.courseId, courseId), eq(courseReviewEvents.action, 'submit')))
    .orderBy(desc(courseReviewEvents.createdAt), desc(courseReviewEvents.id))
    .limit(1)
  return row?.actorUserId ?? null
}

/**
 * Revisiones automáticas antes de enviar a revisión o publicar.
 * Errores (bloquean): curso sin lecciones, lección sin contenido, clave de respuesta incoherente.
 * Advertencias: lecciones sin práctica, sin examen final, reportes pendientes.
 */
export async function courseChecks(courseId: number): Promise<CourseCheck[]> {
  const db = useDb()
  const checks: CourseCheck[] = []
  const lessonRows = await db
    .select({ id: lessons.id, title: lessons.title, contentMd: lessons.contentMd })
    .from(lessons)
    .innerJoin(modules, eq(modules.id, lessons.moduleId))
    .where(eq(modules.courseId, courseId))
  if (!lessonRows.length) checks.push({ level: 'error', message: 'El curso no tiene lecciones.' })
  for (const l of lessonRows) {
    if (l.contentMd.trim().length < 80) checks.push({ level: 'error', message: `La lección «${l.title}» casi no tiene contenido.` })
  }

  const assess = await db.select({ id: assessments.id, type: assessments.type, lessonId: assessments.lessonId }).from(assessments).where(eq(assessments.courseId, courseId))
  const withPractice = new Set(assess.filter((a) => a.type === 'practice').map((a) => a.lessonId))
  const noPractice = lessonRows.filter((l) => !withPractice.has(l.id))
  if (noPractice.length) checks.push({ level: 'warning', message: `${noPractice.length} ${noPractice.length === 1 ? 'lección no tiene' : 'lecciones no tienen'} preguntas de práctica.` })
  if (!assess.some((a) => a.type === 'final_exam')) checks.push({ level: 'warning', message: 'El curso no tiene examen final.' })

  // Coherencia de cada clave de respuesta.
  const qRows = assess.length
    ? await db
        .selectDistinct({ id: questions.id, key: questions.key, type: questions.type })
        .from(questions)
        .innerJoin(assessmentQuestions, eq(assessmentQuestions.questionId, questions.id))
        .where(and(inArray(assessmentQuestions.assessmentId, assess.map((a) => a.id)), eq(questions.status, 'published')))
    : []
  if (assess.length && !qRows.length) checks.push({ level: 'error', message: 'El curso no tiene preguntas.' })
  const ids = qRows.map((q) => q.id)
  if (ids.length) {
    const [opts, nums, texts] = await Promise.all([
      db.select().from(questionOptions).where(inArray(questionOptions.questionId, ids)),
      db.select().from(questionNumericAnswers).where(inArray(questionNumericAnswers.questionId, ids)),
      db.select().from(questionTextAnswers).where(inArray(questionTextAnswers.questionId, ids)),
    ])
    for (const q of qRows) {
      const n = nums.find((x) => x.questionId === q.id)
      const key: AnswerKey = {
        type: q.type,
        options: opts.filter((o) => o.questionId === q.id).map((o) => ({ key: o.key, isCorrect: o.isCorrect, matchKey: o.matchKey, correctPosition: o.correctPosition })),
        numeric: n ? { value: Number(n.value), tolerance: Number(n.tolerance) } : null,
        accepted: texts.filter((t) => t.questionId === q.id).map((t) => t.acceptedText),
      }
      for (const p of answerKeyProblems(key)) checks.push({ level: 'error', message: `Pregunta ${q.key}: ${p}.` })
    }
    const [open] = await db
      .select({ n: count() })
      .from(questionReports)
      .where(and(inArray(questionReports.questionId, ids), eq(questionReports.status, 'open')))
    if (open?.n) checks.push({ level: 'warning', message: `Hay ${open.n} ${open.n === 1 ? 'reporte pendiente' : 'reportes pendientes'} de estudiantes o docentes sobre sus preguntas.` })
  }
  return checks
}
