import { and, asc, desc, eq, sql } from 'drizzle-orm'
import { adaptiveAnswers, adaptiveSkills, assessmentQuestions, assessments, courseGrades, courses, grades, questions, subjectAreas } from '../database/schema'
import { ADAPTIVE_START } from '../../shared/utils/adaptive'

/**
 * Banco de la práctica adaptativa: SOLO preguntas de práctica de lección de cursos publicados.
 * No usa preguntas de retos, evaluaciones finales ni simulacros, para no revelar sus respuestas.
 */
function bankQuery() {
  return useDb()
    .selectDistinct({ id: questions.id, publicId: questions.publicId, difficulty: questions.difficulty, areaId: courses.areaId })
    .from(questions)
    .innerJoin(assessmentQuestions, eq(assessmentQuestions.questionId, questions.id))
    .innerJoin(assessments, eq(assessments.id, assessmentQuestions.assessmentId))
    .innerJoin(courses, eq(courses.id, assessments.courseId))
}

/** Preguntas candidatas de un área para el grado del estudiante (±1 grado; si no hay, hasta su grado + 1). */
export async function adaptiveBank(areaId: number, grade: number | null, viewer?: Viewer) {
  const base = and(
    eq(questions.status, 'published'),
    eq(assessments.type, 'practice'),
    eq(courses.status, 'published'),
    eq(courses.areaId, areaId),
    viewer ? visibleTo('course_id', courses.id, viewer) : undefined,
  )
  if (grade === null) return bankQuery().where(base)
  const inGrades = (min: number, max: number) =>
    sql`EXISTS (SELECT 1 FROM ${courseGrades} cg JOIN ${grades} g ON g.id = cg.grade_id WHERE cg.course_id = ${courses.id} AND g.number BETWEEN ${min} AND ${max})`
  const near = await bankQuery().where(and(base, inGrades(grade - 1, grade + 1)))
  return near.length ? near : bankQuery().where(and(base, inGrades(1, grade + 1)))
}

/** Cuántas veces vio cada pregunta y cuáles respondió hace poco (para no repetirlas seguidas). */
export async function seenQuestions(userId: number, areaId: number) {
  const db = useDb()
  const counts = await db
    .select({ questionId: adaptiveAnswers.questionId, n: sql<number>`COUNT(*)` })
    .from(adaptiveAnswers)
    .where(and(eq(adaptiveAnswers.userId, userId), eq(adaptiveAnswers.areaId, areaId)))
    .groupBy(adaptiveAnswers.questionId)
  const recent = await db
    .select({ questionId: adaptiveAnswers.questionId })
    .from(adaptiveAnswers)
    .where(and(eq(adaptiveAnswers.userId, userId), eq(adaptiveAnswers.areaId, areaId)))
    .orderBy(desc(adaptiveAnswers.answeredAt))
    .limit(8)
  return { counts: new Map(counts.map((c) => [c.questionId, Number(c.n)])), recent: new Set(recent.map((r) => r.questionId)) }
}

/** Áreas con su nivel actual (o el inicial si aún no ha practicado). */
export async function adaptiveAreas(userId: number) {
  const db = useDb()
  const areas = await db.select().from(subjectAreas).orderBy(asc(subjectAreas.id))
  const skills = await db.select().from(adaptiveSkills).where(eq(adaptiveSkills.userId, userId))
  return areas.map((a) => {
    const s = skills.find((x) => x.areaId === a.id)
    return {
      id: a.id,
      code: a.code,
      nameKids: a.nameKids,
      nameTeen: a.nameTeen,
      color: a.color,
      rating: s ? Number(s.rating) : ADAPTIVE_START,
      answered: s?.answered ?? 0,
      correct: s?.correct ?? 0,
    }
  })
}

/** Área de una pregunta de práctica válida para el banco (null si no es elegible). */
export async function adaptiveQuestionArea(questionPublicId: string, viewer?: Viewer) {
  const [row] = await bankQuery()
    .where(
      and(
        eq(questions.publicId, questionPublicId),
        eq(questions.status, 'published'),
        eq(assessments.type, 'practice'),
        eq(courses.status, 'published'),
        viewer ? visibleTo('course_id', courses.id, viewer) : undefined,
      ),
    )
    .limit(1)
  return row ?? null
}

export async function areaIdsWithQuestions(ids: number[], grade: number | null, viewer?: Viewer) {
  const out: number[] = []
  for (const id of ids) if ((await adaptiveBank(id, grade, viewer)).length) out.push(id)
  return out
}

