import { asc, eq, sql } from 'drizzle-orm'
import { pushTokens, studyPlans } from '../../database/schema'

/** GET /api/me/study-plan — plan de estudio semanal y si la persona tiene notificaciones activas. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const db = useDb()
  const [plan, [devices]] = await Promise.all([
    db.select({ weekday: studyPlans.weekday, time: studyPlans.time, minutes: studyPlans.minutes }).from(studyPlans).where(eq(studyPlans.userId, user.id)).orderBy(asc(studyPlans.weekday)),
    db.select({ n: sql<number>`COUNT(*)` }).from(pushTokens).where(eq(pushTokens.userId, user.id)),
  ])
  return { plan, pushDevices: Number(devices?.n ?? 0) }
})
