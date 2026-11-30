/** GET /api/adaptive — nivel por área en la práctica adaptativa y qué áreas tienen preguntas para su grado. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const grade = await userGrade(user.id)
  const areas = await adaptiveAreas(user.id)
  const withQuestions = new Set(await areaIdsWithQuestions(areas.map((a) => a.id), grade, await viewerFor(event)))
  const forKids = grade !== null && grade <= 5
  return {
    grade,
    areas: areas.map((a) => ({
      code: a.code,
      name: forKids ? a.nameKids : a.nameTeen,
      color: a.color,
      rating: a.rating,
      level: adaptiveLevel(a.rating),
      pct: ratingPct(a.rating),
      answered: a.answered,
      accuracy: a.answered ? Math.round((a.correct / a.answered) * 100) : null,
      available: withQuestions.has(a.id),
    })),
  }
})
