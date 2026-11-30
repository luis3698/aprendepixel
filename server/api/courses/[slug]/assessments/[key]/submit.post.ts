import { ulid } from 'ulid'
import { z } from 'zod'
import { assessmentAttempts, attemptAnswers } from '../../../../../database/schema'

/**
 * POST /api/courses/:slug/assessments/:key/submit — retos de módulo y evaluación final.
 * Se califica todo en el servidor; las soluciones y explicaciones se revelan solo tras entregar.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { answers } = await readValidated(event, z.object({ answers: z.record(z.string().length(26), z.unknown()) }))
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const a = await getAssessmentByKey(course.id, getRouterParam(event, 'key') ?? '')
  if (a.type === 'practice') throw createError({ statusCode: 400, statusMessage: 'Las prácticas se responden pregunta por pregunta.' })

  const qs = await questionIdsByPublicId(a.id)
  const keys = await loadAnswerKeys(qs.map((q) => q.id))
  const now = new Date()

  const results = qs.map((q) => {
    const key = keys.get(q.id)!
    const response = answers[q.publicId] ?? null
    const correct = response !== null && grade(key, response)
    return { q, key, response, correct, points: correct ? q.points : 0 }
  })
  const score = results.reduce((s, r) => s + r.points, 0)
  const maxScore = qs.reduce((s, q) => s + q.points, 0)
  const pct = maxScore ? Math.round((score / maxScore) * 100) : 0
  const passed = pct >= a.passingScorePct

  await useDb().transaction(async (tx) => {
    const [res] = await tx
      .insert(assessmentAttempts)
      .values({ publicId: ulid(), userId: user.id, assessmentId: a.id, status: 'submitted', startedAt: now, submittedAt: now, score, maxScore, passed, scoringVersion: SCORING_VERSION })
      .$returningId()
    const answered = results.filter((r) => r.response !== null)
    if (answered.length) {
      await tx.insert(attemptAnswers).values(
        answered.map((r) => ({ attemptId: res!.id, questionId: r.q.id, responseJson: r.response, isCorrect: r.correct, pointsAwarded: r.points, answeredAt: now })),
      )
    }
  })
  await touchEnrollment(user.id, course.id)
  await addMistakesToReview(user.id, results.filter((r) => r.response !== null && !r.correct).map((r) => r.q.id))
  const completion = await recomputeCourseCompletion(user.id, course.id)

  return {
    score,
    maxScore,
    pct,
    passed,
    passingScorePct: a.passingScorePct,
    courseCompleted: completion.completed,
    rewards: await syncRewards(user.id),
    results: results.map((r) => ({
      id: r.q.publicId,
      correct: r.correct,
      answered: r.response !== null,
      response: r.response,
      explanationHtml: renderMd(r.key.explanationMd),
      solution: solutionFor(r.key),
    })),
  }
})
