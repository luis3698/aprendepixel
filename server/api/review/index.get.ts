import { and, asc, eq, inArray, isNull, lte, sql } from 'drizzle-orm'
import { assessmentQuestions, assessments, courses, reviewItems } from '../../database/schema'

/** GET /api/review — preguntas pendientes de repaso para hoy (máx. 10) y resumen por cajas. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const db = useDb()
  const today = colombiaDate()

  const [summary] = await db
    .select({
      due: sql<number>`SUM(CASE WHEN ${reviewItems.masteredAt} IS NULL AND ${reviewItems.dueDate} <= ${today} THEN 1 ELSE 0 END)`,
      upcoming: sql<number>`SUM(CASE WHEN ${reviewItems.masteredAt} IS NULL AND ${reviewItems.dueDate} > ${today} THEN 1 ELSE 0 END)`,
      mastered: sql<number>`SUM(CASE WHEN ${reviewItems.masteredAt} IS NOT NULL THEN 1 ELSE 0 END)`,
      nextDate: sql<string | null>`MIN(CASE WHEN ${reviewItems.masteredAt} IS NULL AND ${reviewItems.dueDate} > ${today} THEN ${reviewItems.dueDate} END)`,
    })
    .from(reviewItems)
    .where(eq(reviewItems.userId, user.id))

  const boxes = await db
    .select({ box: reviewItems.box, n: sql<number>`COUNT(*)` })
    .from(reviewItems)
    .where(and(eq(reviewItems.userId, user.id), isNull(reviewItems.masteredAt)))
    .groupBy(reviewItems.box)

  const due = await db
    .select({ questionId: reviewItems.questionId, box: reviewItems.box })
    .from(reviewItems)
    .where(and(eq(reviewItems.userId, user.id), isNull(reviewItems.masteredAt), lte(reviewItems.dueDate, today)))
    .orderBy(asc(reviewItems.dueDate), asc(reviewItems.box))
    .limit(REVIEW_SESSION_SIZE)

  const ids = due.map((d) => d.questionId)
  const questionsPublic = await getPublicQuestionsByIds(ids)
  // Curso de origen de cada pregunta (contexto para el estudiante).
  const origins = ids.length
    ? await db
        .select({ questionId: assessmentQuestions.questionId, title: courses.title, slug: courses.slug })
        .from(assessmentQuestions)
        .innerJoin(assessments, eq(assessments.id, assessmentQuestions.assessmentId))
        .innerJoin(courses, eq(courses.id, assessments.courseId))
        .where(inArray(assessmentQuestions.questionId, ids))
    : []

  return {
    counts: {
      due: Number(summary?.due ?? 0),
      upcoming: Number(summary?.upcoming ?? 0),
      mastered: Number(summary?.mastered ?? 0),
      nextDate: summary?.nextDate ? String(summary.nextDate).slice(0, 10) : null,
    },
    boxes: [1, 2, 3, 4, 5].map((b) => ({ box: b, count: Number(boxes.find((x) => x.box === b)?.n ?? 0) })),
    rules: REVIEW_RULES,
    items: questionsPublic.map((q, i) => {
      const origin = origins.find((o) => o.questionId === ids[i])
      return { question: q, box: due[i]!.box, course: origin ? { title: origin.title, slug: origin.slug } : null }
    }),
  }
})
