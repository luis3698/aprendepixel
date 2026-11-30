import { eq } from 'drizzle-orm'
import { studyPlans } from '../../database/schema'

/** PUT /api/me/study-plan — reemplaza el plan de estudio semanal (hasta una sesión por día). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { plan } = await readValidated(event, studyPlanSchema)
  await useDb().transaction(async (tx) => {
    await tx.delete(studyPlans).where(eq(studyPlans.userId, user.id))
    if (plan.length) await tx.insert(studyPlans).values(plan.map((p) => ({ userId: user.id, weekday: p.weekday, time: p.time, minutes: p.minutes })))
  })
  return { ok: true }
})
