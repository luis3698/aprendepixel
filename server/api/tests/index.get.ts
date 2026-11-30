import { and, asc, eq, isNull, sql } from 'drizzle-orm'
import { z } from 'zod'
import { assessmentQuestions, assessments } from '../../database/schema'

/** GET /api/tests?type=diagnostic|mock_exam — pruebas disponibles, la recomendada para el grado y el último resultado. */
export default defineEventHandler(async (event) => {
  const { type } = z.object({ type: z.enum(['diagnostic', 'mock_exam']) }).parse(getQuery(event))
  const db = useDb()
  const user = await getSessionUser(event)
  const grade = user ? await userGrade(user.id) : null

  const rows = await db
    .select({
      id: assessments.id,
      key: assessments.key,
      title: assessments.title,
      minGrade: assessments.minGrade,
      maxGrade: assessments.maxGrade,
      timeLimitSeconds: assessments.timeLimitSeconds,
      questionCount: sql<number>`(SELECT COUNT(*) FROM ${assessmentQuestions} WHERE ${assessmentQuestions.assessmentId} = ${assessments.id})`,
    })
    .from(assessments)
    .where(
      and(
        isNull(assessments.courseId),
        eq(assessments.type, type),
        eq(assessments.isPublished, true),
        visibleTo('assessment_id', assessments.id, await viewerFor(event)),
      ),
    )
    .orderBy(asc(assessments.minGrade), asc(assessments.key))

  const last = new Map<number, { pct: number; submittedAt: Date | null }>()
  if (user && rows.length) {
    for (const r of rows) {
      const a = await lastSubmittedAttempt(user.id, r.id)
      if (a) last.set(r.id, { pct: a.maxScore ? Math.round(((a.score ?? 0) / a.maxScore) * 100) : 0, submittedAt: a.submittedAt })
    }
  }
  const fits = (r: (typeof rows)[number]) => grade !== null && r.minGrade !== null && grade >= r.minGrade && grade <= (r.maxGrade ?? r.minGrade)

  return {
    grade,
    recommendedKey: rows.find(fits)?.key ?? null,
    tests: rows.map(({ id, questionCount, ...r }) => ({ ...r, questionCount: Number(questionCount), recommended: fits({ id, questionCount, ...r }), last: last.get(id) ?? null })),
  }
})
