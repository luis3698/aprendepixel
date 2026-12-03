import type { H3Event } from 'h3'
import { and, desc, eq, inArray, isNull, lt } from 'drizzle-orm'
import type { AnswerResult, CourseOption } from '../../shared/utils/tests'
import { analizarSimulacro, type AnalisisSimulacro } from '../../shared/utils/test-analysis'
import {
  assessmentAttempts,
  assessments,
  attemptAnswers,
  competencies,
  courseGrades,
  courses,
  grades,
  profiles,
  questions,
  subjectAreas,
} from '../database/schema'

/** Pruebas independientes: diagnósticos y simulacros (assessments sin curso). */
/** Prueba publicada y visible para quien hace la petición (las creadas en /admin pueden ser solo para un colegio o grado). */
export async function getStandaloneTest(key: string, event: H3Event) {
  const viewer = await viewerFor(event)
  const [t] = await useDb()
    .select()
    .from(assessments)
    .where(
      and(
        eq(assessments.key, key),
        isNull(assessments.courseId),
        inArray(assessments.type, ['diagnostic', 'mock_exam']),
        viewer.privileged ? undefined : eq(assessments.isPublished, true),
        visibleTo('assessment_id', assessments.id, viewer),
      ),
    )
  if (!t) throw createError({ statusCode: 404, message: 'Prueba no encontrada.' })
  return t
}

/** Área y competencia de cada pregunta (para el desglose de resultados). */
export async function questionContext(questionIds: number[], forKids = false) {
  if (!questionIds.length) return new Map<number, Omit<AnswerResult, 'correct' | 'points'>>()
  const rows = await useDb()
    .select({
      id: questions.id,
      areaCode: subjectAreas.code,
      // Primaria ve el nombre amigable del área (p. ej. "Lectura" en vez de "Lectura Crítica").
      areaName: forKids ? subjectAreas.nameKids : subjectAreas.nameTeen,
      competencyCode: competencies.code,
      competencyName: competencies.name,
    })
    .from(questions)
    .innerJoin(competencies, eq(competencies.id, questions.competencyId))
    .innerJoin(subjectAreas, eq(subjectAreas.id, competencies.areaId))
    .where(inArray(questions.id, questionIds))
  return new Map(rows.map(({ id, ...r }) => [id, r]))
}

/** Grado del estudiante (o null si no lo ha configurado). */
export async function userGrade(userId: number) {
  const [p] = await useDb().select({ n: grades.number }).from(profiles).leftJoin(grades, eq(grades.id, profiles.gradeId)).where(eq(profiles.userId, userId))
  return p?.n ?? null
}

/** Cursos publicados (para recomendar) con sus grados; solo los visibles para la persona. */
export async function courseOptions(viewer?: Viewer): Promise<CourseOption[]> {
  const db = useDb()
  const rows = await db
    .select({ id: courses.id, slug: courses.slug, title: courses.title, areaCode: subjectAreas.code })
    .from(courses)
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .where(and(eq(courses.status, 'published'), viewer ? visibleTo('course_id', courses.id, viewer) : undefined))
  const g = rows.length ? await db.select({ courseId: courseGrades.courseId, n: grades.number }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(inArray(courseGrades.courseId, rows.map((r) => r.id))) : []
  return rows.map(({ id, ...r }) => ({ ...r, grades: g.filter((x) => x.courseId === id).map((x) => x.n) }))
}

/** Resumen de un intento entregado: desglose por área/competencia y recomendaciones (diagnóstico). */
export async function summarizeAttempt(attemptId: number, type: 'diagnostic' | 'mock_exam', userId: number) {
  const db = useDb()
  const [attempt] = await db.select().from(assessmentAttempts).where(eq(assessmentAttempts.id, attemptId))
  const [test] = await db.select({ maxGrade: assessments.maxGrade }).from(assessments).where(eq(assessments.id, attempt!.assessmentId))
  const qs = await questionIdsByPublicId(attempt!.assessmentId)
  const answers = await db.select().from(attemptAnswers).where(eq(attemptAnswers.attemptId, attemptId))
  const ctx = await questionContext(qs.map((q) => q.id), (test?.maxGrade ?? 11) <= 5)
  const results: AnswerResult[] = qs.map((q) => ({
    ...ctx.get(q.id)!,
    correct: !!answers.find((a) => a.questionId === q.id && a.isCorrect),
    points: q.points,
  }))
  const byArea = breakdownByArea(results).map((a) => ({ ...a, level: levelLabel(a.pct) }))
  const elapsed = attempt!.submittedAt ? Math.round((attempt!.submittedAt.getTime() - attempt!.startedAt.getTime()) / 1000) : null
  const pct = attempt!.maxScore ? Math.round(((attempt!.score ?? 0) / attempt!.maxScore) * 100) : 0
  const byCompetency = type === 'mock_exam' ? breakdownByCompetency(results) : []

  // Análisis del simulacro: tiempo, dudas, comparación con el intento anterior y qué repasar.
  let analisis: AnalisisSimulacro | null = null
  if (type === 'mock_exam') {
    const preguntas = qs.map((q, i) => {
      const a = answers.find((x) => x.questionId === q.id)
      const c = ctx.get(q.id)
      return { n: i + 1, correct: !!a?.isCorrect, answered: !!a, ms: a?.timeMs ?? null, changes: a?.answerChanges ?? null, competency: c?.competencyCode ?? null, competencyName: c?.competencyName ?? null }
    })
    const [prev] = attempt!.submittedAt
      ? await db
          .select({ id: assessmentAttempts.id, score: assessmentAttempts.score, maxScore: assessmentAttempts.maxScore })
          .from(assessmentAttempts)
          .where(and(eq(assessmentAttempts.userId, userId), eq(assessmentAttempts.assessmentId, attempt!.assessmentId), eq(assessmentAttempts.status, 'submitted'), lt(assessmentAttempts.submittedAt, attempt!.submittedAt)))
          .orderBy(desc(assessmentAttempts.submittedAt))
          .limit(1)
      : []
    let anterior: { pct: number; competencias: { code: string; name: string; pct: number }[] } | null = null
    if (prev) {
      const prevAnswers = await db.select({ questionId: attemptAnswers.questionId, isCorrect: attemptAnswers.isCorrect }).from(attemptAnswers).where(eq(attemptAnswers.attemptId, prev.id))
      const prevResults: AnswerResult[] = qs.map((q) => ({ ...ctx.get(q.id)!, correct: !!prevAnswers.find((a) => a.questionId === q.id && a.isCorrect), points: q.points }))
      anterior = { pct: prev.maxScore ? Math.round(((prev.score ?? 0) / prev.maxScore) * 100) : 0, competencias: breakdownByCompetency(prevResults) }
    }
    analisis = analizarSimulacro(preguntas, { pct, competencias: byCompetency }, anterior)
  }
  return {
    attemptId: attempt!.publicId,
    submittedAt: attempt!.submittedAt,
    score: attempt!.score ?? 0,
    maxScore: attempt!.maxScore ?? 0,
    pct,
    elapsedSeconds: elapsed,
    byArea,
    byCompetency,
    analisis,
    recommendations: type === 'diagnostic' ? recommendCourses(byArea, await courseOptions(await viewerForUser(userId)), await userGrade(userId)) : [],
  }
}

/** Último intento entregado de una prueba por el estudiante. */
export async function lastSubmittedAttempt(userId: number, assessmentId: number) {
  const [a] = await useDb()
    .select()
    .from(assessmentAttempts)
    .where(and(eq(assessmentAttempts.userId, userId), eq(assessmentAttempts.assessmentId, assessmentId), eq(assessmentAttempts.status, 'submitted')))
    .orderBy(desc(assessmentAttempts.submittedAt))
    .limit(1)
  return a ?? null
}
