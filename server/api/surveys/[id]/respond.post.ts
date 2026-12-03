import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { validarRespuestas, type PreguntaEncuesta } from '../../../../shared/utils/surveys'
import { surveyResponses, surveys } from '../../../database/schema'

/** POST /api/surveys/:id/respond — guarda las respuestas (o que la persona la omitió). Una sola vez por persona. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(event, z.object({ skip: z.boolean().optional(), answers: z.record(z.string().max(10), z.unknown()).optional() }))
  const db = useDb()
  const [s] = await db.select().from(surveys).where(and(eq(surveys.publicId, getRouterParam(event, 'id') ?? ''), eq(surveys.isActive, true)))
  if (!s || (s.endsAt && s.endsAt < new Date())) throw createError({ statusCode: 404, message: 'Esta encuesta ya no está disponible.' })

  let answers = null
  if (!body.skip) {
    const v = validarRespuestas(s.questions as PreguntaEncuesta[], body.answers ?? {})
    if (!v.ok) throw createError({ statusCode: 400, message: v.error })
    answers = v.respuestas
  }
  const [prev] = await db.select({ id: surveyResponses.id }).from(surveyResponses).where(and(eq(surveyResponses.surveyId, s.id), eq(surveyResponses.userId, user.id)))
  if (prev) throw createError({ statusCode: 409, message: 'Ya respondiste esta encuesta. ¡Gracias!' })
  await db.insert(surveyResponses).values({ surveyId: s.id, userId: user.id, answers, skipped: !!body.skip })
  return { ok: true }
})
