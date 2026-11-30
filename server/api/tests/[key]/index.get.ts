/** GET /api/tests/:key — información de la prueba y sus preguntas (sin respuestas). Requiere cuenta activa. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const t = await getStandaloneTest(getRouterParam(event, 'key') ?? '', event)
  const last = await lastSubmittedAttempt(user.id, t.id)
  return {
    key: t.key,
    type: t.type as 'diagnostic' | 'mock_exam',
    title: t.title,
    descriptionHtml: t.descriptionMd ? renderMd(t.descriptionMd) : '',
    minGrade: t.minGrade,
    maxGrade: t.maxGrade,
    timeLimitSeconds: t.timeLimitSeconds,
    questions: await getPublicQuestions(t.id),
    last: last ? await summarizeAttempt(last.id, t.type as 'diagnostic' | 'mock_exam', user.id) : null,
  }
})
