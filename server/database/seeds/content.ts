/**
 * Importador de contenido educativo (idempotente).
 *   npm run db:seed:content            → importa cursos nuevos o modificados
 *   npm run db:seed:content -- --force → reimporta todo
 *
 * Lee content/competencies.json y content/courses/<slug>/{course.json, lessons/*.md}.
 * Usa claves estables para actualizar sin duplicar; el progreso de lecciones que se mantienen no se pierde.
 */
import 'dotenv/config'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { and, eq, inArray, isNull, like, notInArray, sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import { ulid } from 'ulid'
import * as s from '../schema'
import { competencyFileSchema, courseSchema, pathsFileSchema, standaloneTestSchema, type CourseContent, type QuestionContent, type StandaloneTest } from '../../content/schema'
import { normalizeAnswer } from '../../utils/grading'
import { normalizeName } from '../../../shared/utils/text'

const ROOT = 'content'
const force = process.argv.includes('--force')

const makeDb = (pool: mysql.Pool) => drizzle(pool, { schema: s, mode: 'default' })
type Db = ReturnType<typeof makeDb>
type Tx = Parameters<Parameters<Db['transaction']>[0]>[0]

function loadCourse(dir: string) {
  const raw = readFileSync(join(dir, 'course.json'), 'utf8')
  const parsed = courseSchema.safeParse(JSON.parse(raw))
  if (!parsed.success) {
    const msg = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
    throw new Error(`Formato inválido en ${dir}/course.json:\n${msg}`)
  }
  const course = parsed.data
  const lessonMd = new Map<string, string>()
  for (const m of course.modules) {
    for (const l of m.lessons) {
      const file = join(dir, 'lessons', `${l.key}.md`)
      if (!existsSync(file)) throw new Error(`Falta la lección ${file}`)
      lessonMd.set(l.key, readFileSync(file, 'utf8').trim())
    }
  }
  const hash = createHash('sha256').update(raw).update([...lessonMd.values()].join('\u0000')).digest('hex')
  return { course, lessonMd, hash }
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
async function importStandaloneTest(db: Db, t: StandaloneTest, competencyIds: Map<string, number>) {
  const prefix = `test-${t.key}`
  await db.transaction(async (tx) => {
    const values = {
      type: t.type,
      title: t.title,
      descriptionMd: t.description,
      minGrade: t.minGrade,
      maxGrade: t.maxGrade,
      timeLimitSeconds: t.timeLimitSeconds ?? null,
      passingScorePct: t.passingScorePct,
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
  })
}

async function importCourse(db: Db, c: CourseContent, lessonMd: Map<string, string>, hash: string, competencyIds: Map<string, number>) {
  await db.transaction(async (tx) => {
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
      await tx.insert(s.courseReviewEvents).values({ courseId, fromStatus: prev.status, toStatus: prev.status, action: 'import', note: `Contenido actualizado desde los archivos (versión ${c.version}).` })
    } else {
      const [res] = await tx.insert(s.courses).values({ publicId: ulid(), slug: c.slug, status: c.status, ...values }).$returningId()
      courseId = res!.id
      await tx.insert(s.courseReviewEvents).values({ courseId, fromStatus: null, toStatus: c.status, action: 'import', note: `Curso creado desde los archivos (versión ${c.version}).` })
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
  })
}

async function main() {
  const url = process.env.NUXT_DATABASE_URL
  if (!url) throw new Error('Falta NUXT_DATABASE_URL en .env')
  const pool = mysql.createPool({ uri: url, timezone: 'Z' })
  const db = makeDb(pool)

  // 1. Competencias
  const competencies = competencyFileSchema.parse(JSON.parse(readFileSync(join(ROOT, 'competencies.json'), 'utf8')))
  const areas = new Map((await db.select().from(s.subjectAreas)).map((a) => [a.code, a.id]))
  const [icfes] = await db.select({ id: s.dataSources.id }).from(s.dataSources).where(eq(s.dataSources.code, 'icfes-saber11'))
  for (const c of competencies) {
    const v = { areaId: areas.get(c.area)!, name: c.name, description: c.description ?? null, frameworkVersion: c.frameworkVersion ?? null, sourceId: icfes?.id ?? null }
    await db.insert(s.competencies).values({ code: c.code, ...v }).onDuplicateKeyUpdate({ set: v })
  }
  const competencyIds = new Map((await db.select({ id: s.competencies.id, code: s.competencies.code }).from(s.competencies)).map((c) => [c.code, c.id]))

  // 2. Cursos (se validan TODOS antes de importar alguno)
  const dirs = readdirSync(join(ROOT, 'courses'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(ROOT, 'courses', d.name))
  const loaded = dirs.map(loadCourse)
  const existing = new Map((await db.select({ slug: s.courses.slug, hash: s.courses.contentHash }).from(s.courses)).map((c) => [c.slug, c.hash]))

  let imported = 0
  for (const { course, lessonMd, hash } of loaded) {
    if (!force && existing.get(course.slug) === hash) continue
    await importCourse(db, course, lessonMd, hash, competencyIds)
    imported++
    console.log(`  ✓ ${course.slug}`)
  }
  // Prerrequisitos al final (pueden apuntar a cursos importados en esta misma ejecución).
  const ids = new Map((await db.select({ id: s.courses.id, slug: s.courses.slug }).from(s.courses)).map((c) => [c.slug, c.id]))
  for (const { course } of loaded) {
    const courseId = ids.get(course.slug)!
    await db.delete(s.coursePrerequisites).where(eq(s.coursePrerequisites.courseId, courseId))
    const pre = course.prerequisites.map((p) => ({ courseId, prerequisiteCourseId: ids.get(p) })).filter((p) => p.prerequisiteCourseId)
    if (pre.length) await db.insert(s.coursePrerequisites).values(pre as { courseId: number; prerequisiteCourseId: number }[])
  }

  // 3. Pruebas independientes (diagnósticos y simulacros): se validan todas antes de importar.
  const testsDir = join(ROOT, 'tests')
  if (existsSync(testsDir)) {
    const tests = readdirSync(testsDir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const r = standaloneTestSchema.safeParse(JSON.parse(readFileSync(join(testsDir, f), 'utf8')))
        if (!r.success) throw new Error(`Formato inválido en ${f}:\n${r.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')}`)
        return r.data
      })
    for (const t of tests) {
      await importStandaloneTest(db, t, competencyIds)
      console.log(`  ✓ prueba ${t.key} (${t.questions.length} preguntas)`)
    }
  }

  // 4. Rutas de aprendizaje (siempre se sincronizan: son pocas filas).
  const paths = pathsFileSchema.parse(JSON.parse(readFileSync(join(ROOT, 'paths.json'), 'utf8')))
  for (const [i, p] of paths.entries()) {
    const missing = p.courses.filter((slug) => !ids.has(slug))
    if (missing.length) throw new Error(`La ruta ${p.slug} referencia cursos inexistentes: ${missing.join(', ')}`)
    const v = { title: p.title, summary: p.summary, descriptionMd: p.description, sortOrder: i + 1, status: 'published' as const }
    await db.insert(s.learningPaths).values({ slug: p.slug, ...v }).onDuplicateKeyUpdate({ set: v })
    const [row] = await db.select({ id: s.learningPaths.id }).from(s.learningPaths).where(eq(s.learningPaths.slug, p.slug))
    await db.delete(s.learningPathCourses).where(eq(s.learningPathCourses.pathId, row!.id))
    await db.insert(s.learningPathCourses).values(p.courses.map((slug, pos) => ({ pathId: row!.id, courseId: ids.get(slug)!, position: pos + 1 })))
  }
  await db.update(s.learningPaths).set({ status: 'archived' }).where(notInArray(s.learningPaths.slug, paths.map((p) => p.slug)))

  const [[n]] = (await pool.query(`SELECT (SELECT COUNT(*) FROM courses) c, (SELECT COUNT(*) FROM lessons) l, (SELECT COUNT(*) FROM questions WHERE status='published') q`)) as any
  console.log(`✓ Contenido: ${imported} curso(s) importado(s) · total ${n.c} cursos, ${n.l} lecciones, ${n.q} preguntas publicadas`)
  await pool.end()
}

main().catch((e) => {
  console.error(e instanceof Error ? `${e.message.split('\nparams')[0]}\nCausa: ${(e.cause as Error)?.message ?? '-'}` : e)
  process.exit(1)
})
