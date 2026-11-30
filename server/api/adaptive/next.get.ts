import { z } from 'zod'

/**
 * GET /api/adaptive/next?area=codigo|mezcla&skip=id1,id2 — siguiente pregunta adaptada al nivel.
 * "mezcla" elige el área más débil (con preguntas disponibles) para reforzarla.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const query = z
    .object({ area: z.string().min(1).max(30), skip: z.string().max(600).optional() })
    .parse(getQuery(event))
  const skip = new Set((query.skip ?? '').split(',').filter((s) => s.length === 26))
  const grade = await userGrade(user.id)
  const areas = await adaptiveAreas(user.id)

  let area = areas.find((a) => a.code === query.area)
  if (query.area === 'mezcla') {
    const usable = new Set(await areaIdsWithQuestions(areas.map((a) => a.id), grade, await viewerFor(event)))
    area = areas.filter((a) => usable.has(a.id)).sort((x, y) => x.rating - y.rating || x.answered - y.answered)[0]
  }
  if (!area) throw createError({ statusCode: 404, statusMessage: 'No encontramos esa área.' })

  const bank = await adaptiveBank(area.id, grade, await viewerFor(event))
  const seen = await seenQuestions(user.id, area.id)
  let candidates = bank.filter((q) => !skip.has(q.publicId) && !seen.recent.has(q.id))
  if (!candidates.length) candidates = bank.filter((q) => !skip.has(q.publicId))
  if (!candidates.length) candidates = bank
  const target = targetDifficulty(area.rating)
  const picked = pickQuestion(candidates.map((q) => ({ ...q, timesSeen: seen.counts.get(q.id) ?? 0 })), target)
  if (!picked) throw createError({ statusCode: 404, statusMessage: 'Aún no hay preguntas de esta área para tu grado.' })

  const [question] = await getPublicQuestionsByIds([picked.id])
  const forKids = grade !== null && grade <= 5
  return {
    area: { code: area.code, name: forKids ? area.nameKids : area.nameTeen, color: area.color },
    rating: area.rating,
    level: adaptiveLevel(area.rating),
    difficulty: picked.difficulty,
    question,
  }
})
