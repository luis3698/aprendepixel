import { desc, eq } from 'drizzle-orm'
import { resumirEncuesta, type PreguntaEncuesta, type Respuestas } from '../../../../shared/utils/surveys'
import { surveyResponses, surveys } from '../../../database/schema'

/** GET /api/admin/surveys/:id — resultados de una encuesta (anónimos: nunca se muestra quién respondió). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const db = useDb()
  const [s] = await db.select().from(surveys).where(eq(surveys.publicId, getRouterParam(event, 'id') ?? ''))
  if (!s) throw createError({ statusCode: 404, message: 'Encuesta no encontrada.' })
  const resp = await db.select({ answers: surveyResponses.answers, skipped: surveyResponses.skipped }).from(surveyResponses).where(eq(surveyResponses.surveyId, s.id)).orderBy(desc(surveyResponses.createdAt))
  const respondidas = resp.filter((r) => !r.skipped && r.answers).map((r) => r.answers as Respuestas)
  return {
    id: s.publicId,
    title: s.title,
    intro: s.intro,
    audience: s.audience,
    isActive: s.isActive,
    endsAt: s.endsAt,
    respondidas: respondidas.length,
    omitidas: resp.length - respondidas.length,
    resumen: resumirEncuesta(s.questions as PreguntaEncuesta[], respondidas),
  }
})
