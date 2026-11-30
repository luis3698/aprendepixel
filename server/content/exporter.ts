/**
 * Exporta contenido de la base de datos al mismo formato JSON de content/ (para editarlo en /admin).
 * Las respuestas cortas aceptadas se guardan normalizadas (sin tildes ni mayúsculas): así se exportan.
 */
import { and, asc, eq, inArray, isNull, sql } from 'drizzle-orm'
import * as s from '../database/schema'
import type { Db } from './importer'

type AssessmentRow = typeof s.assessments.$inferSelect

/** Preguntas de una evaluación en el formato de contenido (orden y puntos incluidos). */
async function exportQuestions(db: Db, assessmentId: number, keyPrefix: string) {
  const links = await db
    .select({ q: s.questions, points: s.assessmentQuestions.points, competency: s.competencies.code })
    .from(s.assessmentQuestions)
    .innerJoin(s.questions, eq(s.questions.id, s.assessmentQuestions.questionId))
    .leftJoin(s.competencies, eq(s.competencies.id, s.questions.competencyId))
    .where(and(eq(s.assessmentQuestions.assessmentId, assessmentId), eq(s.questions.status, 'published')))
    .orderBy(asc(s.assessmentQuestions.position))
  return formatQuestions(db, links, keyPrefix)
}

/** Una pregunta cualquiera en el formato de contenido (para reutilizarla desde el banco de preguntas). */
export async function exportQuestionById(db: Db, questionId: number) {
  const links = await db
    .select({ q: s.questions, points: sql<number>`1`, competency: s.competencies.code })
    .from(s.questions)
    .leftJoin(s.competencies, eq(s.competencies.id, s.questions.competencyId))
    .where(eq(s.questions.id, questionId))
  const [q] = await formatQuestions(db, links, '')
  return q ?? null
}

type QuestionLink = { q: typeof s.questions.$inferSelect; points: number; competency: string | null }

async function formatQuestions(db: Db, links: QuestionLink[], keyPrefix: string) {
  const ids = links.map((l) => l.q.id)
  if (!ids.length) return []
  const [opts, nums, texts] = await Promise.all([
    db.select().from(s.questionOptions).where(inArray(s.questionOptions.questionId, ids)).orderBy(asc(s.questionOptions.position)),
    db.select().from(s.questionNumericAnswers).where(inArray(s.questionNumericAnswers.questionId, ids)),
    db.select().from(s.questionTextAnswers).where(inArray(s.questionTextAnswers.questionId, ids)),
  ])
  return links.map(({ q, points, competency }) => {
    const own = opts.filter((o) => o.questionId === q.id)
    const base: Record<string, unknown> = {
      key: q.key.startsWith(`${keyPrefix}.`) ? q.key.slice(keyPrefix.length + 1) : q.key,
      type: q.type,
      stem: q.stemMd,
      explanation: q.explanationMd,
      ...(q.hintMd ? { hint: q.hintMd } : {}),
      difficulty: q.difficulty,
      ...(competency ? { competency } : {}),
      points,
      ...(q.widget ? { widget: q.widget } : {}),
    }
    switch (q.type) {
      case 'single_choice':
      case 'multi_choice':
        return { ...base, options: own.map((o) => ({ key: o.key, label: o.labelMd, correct: o.isCorrect })) }
      case 'true_false':
        return { ...base, answer: own.find((o) => o.key === 'v')?.isCorrect ?? true }
      case 'matching':
        return { ...base, pairs: own.map((o) => ({ key: o.key, left: o.labelMd, right: o.matchKey ?? '' })) }
      case 'ordering':
        return { ...base, items: [...own].sort((a, b) => (a.correctPosition ?? 0) - (b.correctPosition ?? 0)).map((o) => ({ key: o.key, label: o.labelMd })) }
      case 'numeric': {
        const n = nums.find((x) => x.questionId === q.id)
        return { ...base, value: Number(n?.value ?? 0), tolerance: Number(n?.tolerance ?? 0), ...(n?.unit ? { unit: n.unit } : {}) }
      }
      case 'short_text':
        return { ...base, accepted: texts.filter((t) => t.questionId === q.id).map((t) => t.acceptedText) }
    }
  })
}

const assessmentContent = async (db: Db, a: AssessmentRow | undefined, prefix: string) =>
  a ? { title: a.title, passingScorePct: a.passingScorePct, ...(a.timeLimitSeconds ? { timeLimitSeconds: a.timeLimitSeconds } : {}), questions: await exportQuestions(db, a.id, prefix) } : undefined

/** Curso completo; cada lección incluye su texto en `content` (en los archivos va en lessons/<clave>.md). */
export async function exportCourse(db: Db, slug: string) {
  const [row] = await db
    .select({ c: s.courses, area: s.subjectAreas.code })
    .from(s.courses)
    .innerJoin(s.subjectAreas, eq(s.subjectAreas.id, s.courses.areaId))
    .where(eq(s.courses.slug, slug))
  if (!row) return null
  const c = row.c
  const [gradeRows, compRows, preRows, objRows, glossRows, moduleRows, assessRows] = await Promise.all([
    db.select({ n: s.grades.number }).from(s.courseGrades).innerJoin(s.grades, eq(s.grades.id, s.courseGrades.gradeId)).where(eq(s.courseGrades.courseId, c.id)).orderBy(asc(s.grades.number)),
    db.select({ code: s.competencies.code }).from(s.courseCompetencies).innerJoin(s.competencies, eq(s.competencies.id, s.courseCompetencies.competencyId)).where(eq(s.courseCompetencies.courseId, c.id)),
    db.select({ slug: s.courses.slug }).from(s.coursePrerequisites).innerJoin(s.courses, eq(s.courses.id, s.coursePrerequisites.prerequisiteCourseId)).where(eq(s.coursePrerequisites.courseId, c.id)),
    db.select().from(s.courseObjectives).where(eq(s.courseObjectives.courseId, c.id)).orderBy(asc(s.courseObjectives.position)),
    db.select().from(s.glossaryTerms).where(eq(s.glossaryTerms.courseId, c.id)),
    db.select().from(s.modules).where(eq(s.modules.courseId, c.id)).orderBy(asc(s.modules.position)),
    db.select().from(s.assessments).where(eq(s.assessments.courseId, c.id)),
  ])
  const lessonRows = moduleRows.length
    ? await db.select().from(s.lessons).where(inArray(s.lessons.moduleId, moduleRows.map((m) => m.id))).orderBy(asc(s.lessons.position))
    : []
  const modules = []
  for (const m of moduleRows) {
    const lessons = []
    for (const l of lessonRows.filter((x) => x.moduleId === m.id)) {
      const practice = assessRows.find((a) => a.type === 'practice' && a.lessonId === l.id)
      lessons.push({ key: l.key, title: l.title, minutes: l.estimatedMinutes, content: l.contentMd, practice: practice ? await exportQuestions(db, practice.id, slug) : [] })
    }
    const quiz = await assessmentContent(db, assessRows.find((a) => a.type === 'module_quiz' && a.moduleId === m.id), slug)
    modules.push({ key: m.key, title: m.title, ...(m.summary ? { summary: m.summary } : {}), lessons, ...(quiz ? { quiz } : {}) })
  }
  const finalExam = await assessmentContent(db, assessRows.find((a) => a.type === 'final_exam'), slug)
  return {
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    description: c.descriptionMd,
    area: row.area,
    grades: gradeRows.map((g) => g.n),
    difficulty: c.difficulty,
    estimatedMinutes: c.estimatedMinutes,
    author: c.author,
    license: c.license,
    version: c.version,
    reviewedAt: (c.reviewedAt ?? new Date()).toISOString().slice(0, 10),
    status: c.status === 'archived' ? 'draft' : c.status,
    competencies: compRows.map((r) => r.code),
    prerequisites: preRows.map((r) => r.slug),
    objectives: objRows.map((o) => o.text),
    glossary: glossRows.map((g) => ({ term: g.term, definition: g.definitionMd })),
    modules,
    ...(finalExam ? { finalExam } : {}),
  }
}

/** Prueba independiente (diagnóstico o simulacro). */
export async function exportTest(db: Db, key: string) {
  const [a] = await db.select().from(s.assessments).where(and(isNull(s.assessments.courseId), eq(s.assessments.key, key)))
  if (!a || (a.type !== 'diagnostic' && a.type !== 'mock_exam')) return null
  return {
    key: a.key,
    type: a.type,
    title: a.title,
    description: a.descriptionMd ?? '',
    minGrade: a.minGrade ?? 1,
    maxGrade: a.maxGrade ?? a.minGrade ?? 11,
    ...(a.timeLimitSeconds ? { timeLimitSeconds: a.timeLimitSeconds } : {}),
    passingScorePct: a.passingScorePct,
    questions: await exportQuestions(db, a.id, `test-${a.key}`),
    isPublished: a.isPublished,
  }
}

/** Ruta de aprendizaje con sus cursos en orden. */
export async function exportPath(db: Db, slug: string) {
  const [p] = await db.select().from(s.learningPaths).where(eq(s.learningPaths.slug, slug))
  if (!p) return null
  const courses = await db
    .select({ slug: s.courses.slug })
    .from(s.learningPathCourses)
    .innerJoin(s.courses, eq(s.courses.id, s.learningPathCourses.courseId))
    .where(eq(s.learningPathCourses.pathId, p.id))
    .orderBy(asc(s.learningPathCourses.position))
  return { slug: p.slug, title: p.title, summary: p.summary, description: p.descriptionMd, courses: courses.map((c) => c.slug), status: p.status }
}
