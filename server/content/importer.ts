/**
 * Funciones de importación de contenido a la base de datos, compartidas por el script
 * (npm run db:seed:content, desde content/) y el sitio de administración (contenido creado en /admin).
 * Usan claves estables para actualizar sin duplicar: el progreso de lecciones que se mantienen no se pierde.
 */
import { and, eq, inArray, isNull, like, notInArray, sql } from 'drizzle-orm'
import type { MySql2Database } from 'drizzle-orm/mysql2'
import { ulid } from 'ulid'
import * as s from '../database/schema'
import type { CourseContent, QuestionContent, StandaloneTest } from './schema'
import { normalizeAnswer } from '../utils/grading'
import { normalizeName } from '../../shared/utils/text'

export type Db = MySql2Database<typeof s>
type Tx = Parameters<Parameters<Db['transaction']>[0]>[0]

/** Claves de contenido que se administran desde el panel (el script de archivos no las toca). */
export async function managedByPanel(db: Db, kind: 'course' | 'test' | 'path') {
  const rows = await db.select({ key: s.adminContent.key }).from(s.adminContent).where(eq(s.adminContent.kind, kind))
  return new Set(rows.map((r) => r.key))
}

async function upsertQuestion(tx: Tx, slug: string, q: QuestionContent, competencyIds: Map<string, number>) {
  const key = `${slug}.${q.key}`
  const competencyId = q.competency ? competencyIds.get(q.competency) : null
  if (q.competency && !competencyId) throw new Error(`Competencia desconocida ${q.competency} en ${key}`)
  const values = {
    type: q.type,
    stemMd: q.stem,
    explanationMd: q.explanation,
    hintMd: q.hint ?? null,
    widget: q.widget ?? null,
    difficulty: q.difficulty,
    competencyId: competencyId ?? null,
    status: 'published' as const,
  }
  await tx.insert(s.questions).values({ publicId: ulid(), key, ...values }).onDuplicateKeyUpdate({ set: values })
  const [row] = await tx.select({ id: s.questions.id }).from(s.questions).where(eq(s.questions.key, key))
  const questionId = row!.id

  // La clave de respuesta se reemplaza completa (las respuestas de estudiantes guardan claves, no ids).
  await tx.delete(s.questionOptions).where(eq(s.questionOptions.questionId, questionId))
  await tx.delete(s.questionNumericAnswers).where(eq(s.questionNumericAnswers.questionId, questionId))
  await tx.delete(s.questionTextAnswers).where(eq(s.questionTextAnswers.questionId, questionId))

  const opts: (typeof s.questionOptions.$inferInsert)[] = []
  switch (q.type) {
    case 'single_choice':
    case 'multi_choice':
      q.options.forEach((o, i) => opts.push({ questionId, key: o.key, position: i + 1, labelMd: o.label, isCorrect: o.correct }))
      break
    case 'true_false':
      opts.push({ questionId, key: 'v', position: 1, labelMd: 'Verdadero', isCorrect: q.answer })
      opts.push({ questionId, key: 'f', position: 2, labelMd: 'Falso', isCorrect: !q.answer })
      break
    case 'matching':
      q.pairs.forEach((p, i) => opts.push({ questionId, key: p.key, position: i + 1, labelMd: p.left, matchKey: p.right }))
      break
    case 'ordering':
      q.items.forEach((it, i) => opts.push({ questionId, key: it.key, position: i + 1, labelMd: it.label, correctPosition: i + 1 }))
      break
    case 'numeric':
      await tx.insert(s.questionNumericAnswers).values({ questionId, value: String(q.value), tolerance: String(q.tolerance), unit: q.unit ?? null })
      break
    case 'short_text': {
      const accepted = [...new Set(q.accepted.map(normalizeAnswer))]
      await tx.insert(s.questionTextAnswers).values(accepted.map((acceptedText) => ({ questionId, acceptedText })))
      break
    }
  }
  if (opts.length) await tx.insert(s.questionOptions).values(opts)
  return questionId
}

async function upsertAssessment(
  tx: Tx,
  courseId: number,
  slug: string,
  key: string,
  type: 'practice' | 'module_quiz' | 'final_exam',
  parent: { moduleId?: number; lessonId?: number },
  a: { title: string; passingScorePct: number; timeLimitSeconds?: number; questions: QuestionContent[] },
  competencyIds: Map<string, number>,
) {
  const values = {
    type,
    title: a.title,
    moduleId: parent.moduleId ?? null,
    lessonId: parent.lessonId ?? null,
    passingScorePct: a.passingScorePct,
    timeLimitSeconds: a.timeLimitSeconds ?? null,
  }
  await tx.insert(s.assessments).values({ publicId: ulid(), courseId, key, ...values }).onDuplicateKeyUpdate({ set: values })
  const [row] = await tx.select({ id: s.assessments.id }).from(s.assessments).where(and(eq(s.assessments.courseId, courseId), eq(s.assessments.key, key)))
  const assessmentId = row!.id
  await tx.delete(s.assessmentQuestions).where(eq(s.assessmentQuestions.assessmentId, assessmentId))
  const links = []
  for (const [i, q] of a.questions.entries()) {
    links.push({ assessmentId, questionId: await upsertQuestion(tx, slug, q, competencyIds), position: i + 1, points: q.points })
  }
  if (links.length) await tx.insert(s.assessmentQuestions).values(links)
  return key
}

/** Importa una prueba independiente (diagnóstico o simulacro). Las preguntas usan el prefijo "test-<clave>.". */
export async function importStandaloneTest(db: Db, t: StandaloneTest, competencyIds: Map<string, number>) {
  const prefix = `test-${t.key}`
  return db.transaction(async (tx) => {
    const values = {
      type: t.type,
      title: t.title,
      descriptionMd: t.description,
      minGrade: t.minGrade,
      maxGrade: t.maxGrade,
      timeLimitSeconds: t.timeLimitSeconds ?? null,
      passingScorePct: t.passingScorePct,
      // Si el archivo existe, la prueba está publicada (vuelve a publicarse si antes se retiró su archivo).
      isPublished: true,
    }
    // Sin curso: se busca por la clave (única gracias a la columna generada standalone_key).
    const [existing] = await tx.select({ id: s.assessments.id }).from(s.assessments).where(and(isNull(s.assessments.courseId), eq(s.assessments.key, t.key)))
    let assessmentId: number
    if (existing) {
      await tx.update(s.assessments).set(values).where(eq(s.assessments.id, existing.id))
      assessmentId = existing.id
    } else {
      const [res] = await tx.insert(s.assessments).values({ publicId: ulid(), key: t.key, courseId: null, ...values }).$returningId()
      assessmentId = res!.id
    }
    await tx.delete(s.assessmentQuestions).where(eq(s.assessmentQuestions.assessmentId, assessmentId))
    const links = []
    for (const [i, q] of t.questions.entries()) {
      links.push({ assessmentId, questionId: await upsertQuestion(tx, prefix, q, competencyIds), position: i + 1, points: q.points })
    }
    await tx.insert(s.assessmentQuestions).values(links)
    const keep = t.questions.map((q) => `${prefix}.${q.key}`)
    await tx.update(s.questions).set({ status: 'retired' }).where(and(like(s.questions.key, `${prefix}.%`), notInArray(s.questions.key, keep)))
    return assessmentId
  })
}

/**
 * Importa (crea o actualiza) un curso completo. `origin` indica de dónde viene: los archivos de content/
 * o el sitio de administración (con la cuenta que lo guardó, para el historial editorial).
 */
export async function importCourse(
  db: Db,
  c: CourseContent,
  lessonMd: Map<string, string>,
  hash: string,
  competencyIds: Map<string, number>,
  origin: { from: 'file' } | { from: 'panel'; actorUserId: number } = { from: 'file' },
) {
  const actorUserId = origin.from === 'panel' ? origin.actorUserId : null
  const where = origin.from === 'panel' ? 'en el sitio de administración' : 'desde los archivos'
  return db.transaction(async (tx) => {
    const [area] = await tx.select({ id: s.subjectAreas.id }).from(s.subjectAreas).where(eq(s.subjectAreas.code, c.area))
    const gradeRows = await tx.select({ id: s.grades.id, number: s.grades.number }).from(s.grades).where(inArray(s.grades.number, c.grades))

    const values = {
      title: c.title,
      summary: c.summary,
      descriptionMd: c.description,
      areaId: area!.id,
      difficulty: c.difficulty,
      estimatedMinutes: c.estimatedMinutes,
      isDemo: true,
      author: c.author,
      license: c.license,
      version: c.version,
      reviewedAt: new Date(c.reviewedAt),
      contentHash: hash,
    }
    // El estado del archivo solo se usa al crear el curso; después lo maneja el panel de editores (/editor/cursos).
    const [prev] = await tx.select({ id: s.courses.id, status: s.courses.status }).from(s.courses).where(eq(s.courses.slug, c.slug))
    let courseId: number
    if (prev) {
      await tx.update(s.courses).set(values).where(eq(s.courses.id, prev.id))
      courseId = prev.id
      await tx.insert(s.courseReviewEvents).values({ courseId, fromStatus: prev.status, toStatus: prev.status, action: origin.from === 'panel' ? 'edit' : 'import', actorUserId, note: `Contenido actualizado ${where} (versión ${c.version}).` })
    } else {
      const [res] = await tx.insert(s.courses).values({ publicId: ulid(), slug: c.slug, status: c.status, ...values }).$returningId()
      courseId = res!.id
      await tx.insert(s.courseReviewEvents).values({ courseId, fromStatus: null, toStatus: c.status, action: origin.from === 'panel' ? 'edit' : 'import', actorUserId, note: `Curso creado ${where} (versión ${c.version}).` })
    }

    // Relaciones simples: se reemplazan.
    await tx.delete(s.courseObjectives).where(eq(s.courseObjectives.courseId, courseId))
    await tx.insert(s.courseObjectives).values(c.objectives.map((text, i) => ({ courseId, position: i + 1, text })))
    await tx.delete(s.glossaryTerms).where(eq(s.glossaryTerms.courseId, courseId))
    if (c.glossary.length) {
      await tx.insert(s.glossaryTerms).values(c.glossary.map((g) => ({ courseId, term: g.term, normalizedTerm: normalizeName(g.term), definitionMd: g.definition })))
    }
    await tx.delete(s.courseGrades).where(eq(s.courseGrades.courseId, courseId))
    await tx.insert(s.courseGrades).values(gradeRows.map((g) => ({ courseId, gradeId: g.id })))
    await tx.delete(s.courseCompetencies).where(eq(s.courseCompetencies.courseId, courseId))
    const comp = c.competencies.map((code) => {
      const cid = competencyIds.get(code)
      if (!cid) throw new Error(`Competencia desconocida ${code} en ${c.slug}`)
      return { courseId, competencyId: cid }
    })
    if (comp.length) await tx.insert(s.courseCompetencies).values(comp)

    const keptModules: string[] = []
    const keptAssessments: string[] = []
    for (const [mi, m] of c.modules.entries()) {
      const mv = { position: mi + 1, title: m.title, summary: m.summary ?? null }
      await tx.insert(s.modules).values({ courseId, key: m.key, ...mv }).onDuplicateKeyUpdate({ set: mv })
      const [mod] = await tx.select({ id: s.modules.id }).from(s.modules).where(and(eq(s.modules.courseId, courseId), eq(s.modules.key, m.key)))
      const moduleId = mod!.id
      keptModules.push(m.key)

      const keptLessons: string[] = []
      for (const [li, l] of m.lessons.entries()) {
        const lv = { position: li + 1, title: l.title, contentMd: lessonMd.get(l.key)!, estimatedMinutes: l.minutes }
        await tx.insert(s.lessons).values({ moduleId, key: l.key, ...lv }).onDuplicateKeyUpdate({ set: lv })
        const [les] = await tx.select({ id: s.lessons.id }).from(s.lessons).where(and(eq(s.lessons.moduleId, moduleId), eq(s.lessons.key, l.key)))
        keptLessons.push(l.key)
        if (l.practice.length) {
          keptAssessments.push(
            await upsertAssessment(tx, courseId, c.slug, `practice-${l.key}`, 'practice', { lessonId: les!.id }, { title: `Práctica: ${l.title}`, passingScorePct: 0, questions: l.practice }, competencyIds),
          )
        }
      }
      await tx.delete(s.lessons).where(and(eq(s.lessons.moduleId, moduleId), notInArray(s.lessons.key, keptLessons)))
      if (m.quiz) {
        keptAssessments.push(await upsertAssessment(tx, courseId, c.slug, `quiz-${m.key}`, 'module_quiz', { moduleId }, m.quiz, competencyIds))
      }
    }
    await tx.delete(s.modules).where(and(eq(s.modules.courseId, courseId), notInArray(s.modules.key, keptModules)))
    if (c.finalExam) keptAssessments.push(await upsertAssessment(tx, courseId, c.slug, 'final', 'final_exam', {}, c.finalExam, competencyIds))
    await tx.delete(s.assessments).where(and(eq(s.assessments.courseId, courseId), notInArray(s.assessments.key, keptAssessments)))

    // Preguntas que ya no están en ningún archivo se retiran (no se borran: conservan el historial de intentos).
    const liveKeys = (await tx
      .select({ key: s.questions.key })
      .from(s.questions)
      .innerJoin(s.assessmentQuestions, eq(s.assessmentQuestions.questionId, s.questions.id))
      .innerJoin(s.assessments, eq(s.assessments.id, s.assessmentQuestions.assessmentId))
      .where(eq(s.assessments.courseId, courseId))).map((r) => r.key)
    await tx
      .update(s.questions)
      .set({ status: 'retired' })
      .where(and(like(s.questions.key, `${c.slug}.%`), liveKeys.length ? notInArray(s.questions.key, liveKeys) : sql`1=1`))
    return courseId
  })
}

/** Reemplaza los prerrequisitos de un curso (slugs que no existan se ignoran). */
export async function setPrerequisites(db: Db, courseId: number, slugs: string[]) {
  await db.delete(s.coursePrerequisites).where(eq(s.coursePrerequisites.courseId, courseId))
  if (!slugs.length) return
  const rows = await db.select({ id: s.courses.id }).from(s.courses).where(inArray(s.courses.slug, slugs))
  if (rows.length) await db.insert(s.coursePrerequisites).values(rows.map((r) => ({ courseId, prerequisiteCourseId: r.id })))
}

/** Crea o actualiza una ruta de aprendizaje con sus cursos en orden. Devuelve su id. */
export async function importPath(
  db: Db,
  p: { slug: string; title: string; summary: string; description: string; courses: string[] },
  opts: { status?: 'draft' | 'published'; sortOrder?: number } = {},
) {
  const courseRows = p.courses.length ? await db.select({ id: s.courses.id, slug: s.courses.slug }).from(s.courses).where(inArray(s.courses.slug, p.courses)) : []
  const ids = new Map(courseRows.map((c) => [c.slug, c.id]))
  const missing = p.courses.filter((slug) => !ids.has(slug))
  if (missing.length) throw new Error(`La ruta referencia cursos inexistentes: ${missing.join(', ')}`)
  return db.transaction(async (tx) => {
    const v = { title: p.title, summary: p.summary, descriptionMd: p.description }
    const [prev] = await tx.select({ id: s.learningPaths.id }).from(s.learningPaths).where(eq(s.learningPaths.slug, p.slug))
    let pathId: number
    if (prev) {
      await tx.update(s.learningPaths).set({ ...v, ...(opts.status ? { status: opts.status } : {}) }).where(eq(s.learningPaths.id, prev.id))
      pathId = prev.id
    } else {
      const [res] = await tx.insert(s.learningPaths).values({ slug: p.slug, ...v, status: opts.status ?? 'draft', sortOrder: opts.sortOrder ?? 100 }).$returningId()
      pathId = res!.id
    }
    await tx.delete(s.learningPathCourses).where(eq(s.learningPathCourses.pathId, pathId))
    if (p.courses.length) await tx.insert(s.learningPathCourses).values(p.courses.map((slug, pos) => ({ pathId, courseId: ids.get(slug)!, position: pos + 1 })))
    return pathId
  })
}
