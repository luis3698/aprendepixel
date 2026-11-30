import { and, eq, sql } from 'drizzle-orm'
import { studyPlans, users } from '../../database/schema'

/**
 * Tarea programada (cada 5 minutos): envía el recordatorio del plan de estudio a quienes tienen una sesión
 * planeada en este momento (hora de Colombia). No se envía si la persona ya estudió hoy ni más de una vez al día.
 */
export default defineTask({
  meta: { name: 'study:reminders', description: 'Recordatorios del plan de estudio por notificación push' },
  async run() {
    const now = new Date()
    const clock = colombiaClock(now)
    const db = useDb()
    const candidates = await db
      .select({ userId: studyPlans.userId, weekday: studyPlans.weekday, time: studyPlans.time, minutes: studyPlans.minutes, lastRemindedOn: studyPlans.lastRemindedOn })
      .from(studyPlans)
      .innerJoin(users, eq(users.id, studyPlans.userId))
      .where(and(eq(studyPlans.weekday, clock.weekday), eq(users.status, 'active'), sql`${studyPlans.time} <= ${clock.time}`))
    const due = candidates.filter((c) => reminderDue(c, now))
    if (!due.length) return { result: { due: 0, sent: 0 } }

    // Quien ya estudió hoy no recibe el recordatorio (pero se marca como hecho).
    const studied = new Set(
      (await rows<{ user_id: number }>(sql`SELECT user_id FROM activity_days WHERE activity_date = ${clock.date} AND user_id IN (${sql.join(due.map((d) => sql`${d.userId}`), sql`, `)})`)).map((r) => Number(r.user_id)),
    )
    let sent = 0
    for (const d of due) {
      await db.update(studyPlans).set({ lastRemindedOn: clock.date }).where(and(eq(studyPlans.userId, d.userId), eq(studyPlans.weekday, d.weekday)))
      if (studied.has(d.userId)) continue
      const r = await sendPush([d.userId], {
        title: '⏰ ¡Hora de estudiar!',
        body: `Tu plan de hoy: ${d.minutes} minutos. Sigue tu racha en AprendePixel.`,
        link: '/perfil',
      }).catch(() => null)
      if (r?.delivered) sent++
    }
    return { result: { due: due.length, sent } }
  },
})
