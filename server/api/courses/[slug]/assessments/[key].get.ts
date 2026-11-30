/** GET /api/courses/:slug/assessments/:key — reto de módulo o evaluación final (preguntas sin respuestas). */
export default defineEventHandler(async (event) => {
  await requireUser(event)
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const a = await getAssessmentByKey(course.id, getRouterParam(event, 'key') ?? '')
  if (a.type === 'practice') throw createError({ statusCode: 404, statusMessage: 'Evaluación no encontrada.' })
  return {
    course: { slug: course.slug, title: course.title },
    key: a.key,
    type: a.type,
    title: a.title,
    passingScorePct: a.passingScorePct,
    timeLimitSeconds: a.timeLimitSeconds,
    questions: await getPublicQuestions(a.id),
  }
})
