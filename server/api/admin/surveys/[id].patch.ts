import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { surveys } from '../../../database/schema'

/** PATCH /api/admin/surveys/:id — activa o cierra una encuesta. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const id = getRouterParam(event, 'id') ?? ''
  const { isActive } = await readValidated(event, z.object({ isActive: z.boolean() }))
  const [s] = await useDb().select({ title: surveys.title }).from(surveys).where(eq(surveys.publicId, id))
  if (!s) throw createError({ statusCode: 404, message: 'Encuesta no encontrada.' })
  await useDb().update(surveys).set({ isActive }).where(eq(surveys.publicId, id))
  await audit(event, isActive ? 'survey.open' : 'survey.close', 'survey', id, `${isActive ? 'Reabrió' : 'Cerró'} la encuesta «${s.title}»`)
  return { ok: true }
})
