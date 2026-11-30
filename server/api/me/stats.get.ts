import { and, desc, eq, sql } from 'drizzle-orm'
import { activityDays, badges, pointLedger, pointRules, userBadges } from '../../database/schema'

/** GET /api/me/stats — puntos, nivel, racha, calendario, insignias y retos del estudiante en sesión. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const db = useDb()
  const today = colombiaDate()
  const month = colombiaMonth()
  const CO = sql.raw('INTERVAL 5 HOUR')

  const [[totals], dayRows, badgeRows, recent] = await Promise.all([
    db
      .select({
        total: sql<number>`COALESCE(SUM(${pointLedger.points}), 0)`,
        month: sql<number>`COALESCE(SUM(CASE WHEN ${pointLedger.periodMonth} = ${month} THEN ${pointLedger.points} ELSE 0 END), 0)`,
      })
      .from(pointLedger)
      .where(eq(pointLedger.userId, user.id)),
    db.select({ d: activityDays.activityDate }).from(activityDays).where(eq(activityDays.userId, user.id)),
    db
      .select({ code: badges.code, name: badges.name, description: badges.description, icon: badges.icon, awardedAt: userBadges.awardedAt })
      .from(badges)
      .leftJoin(userBadges, and(eq(userBadges.badgeId, badges.id), eq(userBadges.userId, user.id)))
      .orderBy(badges.id),
    db
      .select({ description: pointRules.description, code: pointRules.code, points: pointLedger.points, awardedAt: pointLedger.awardedAt })
      .from(pointLedger)
      .innerJoin(pointRules, eq(pointRules.id, pointLedger.ruleId))
      .where(eq(pointLedger.userId, user.id))
      .orderBy(desc(pointLedger.awardedAt), desc(pointLedger.id))
      .limit(8),
  ])

  const days = dayRows.map((r) => String(r.d).slice(0, 10))
  const streak = computeStreak(days, today)
  const active = new Set(days)
  const frozen = new Set(streak.frozenDays)
  const calendar = Array.from({ length: 35 }, (_, i) => {
    const d = addDays(today, i - 34)
    return { date: d, state: active.has(d) ? 'active' : frozen.has(d) ? 'frozen' : 'empty' }
  })

  // Progreso de los retos del día y de la semana (mismas reglas que el motor).
  const [[c]] = (await db.execute(sql`
    SELECT
      (SELECT COUNT(*) FROM lesson_progress WHERE user_id = ${user.id} AND status = 'completed' AND DATE(completed_at - ${CO}) = ${today}) AS dLesson,
      (SELECT COUNT(*) FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id JOIN assessments a ON a.id = at.assessment_id
        WHERE at.user_id = ${user.id} AND a.type = 'practice' AND aa.try_number = 1 AND aa.is_correct = 1 AND DATE(aa.answered_at - ${CO}) = ${today}) AS dPractice,
      (SELECT COUNT(*) FROM activity_days WHERE user_id = ${user.id} AND YEARWEEK(activity_date, 3) = YEARWEEK(${today}, 3)) AS wDays,
      (SELECT COUNT(*) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
        WHERE at.user_id = ${user.id} AND at.passed = 1 AND a.type IN ('module_quiz', 'final_exam') AND YEARWEEK(DATE(at.submitted_at - ${CO}), 3) = YEARWEEK(${today}, 3)) AS wPass
  `)) as unknown as [[{ dLesson: number; dPractice: number; wDays: number; wPass: number }]]
  const progress: Record<string, number> = { D_LESSON: c.dLesson, D_PRACTICE: c.dPractice, W_DAYS: c.wDays, W_PASS: c.wPass }

  return {
    points: { total: Number(totals!.total), month: Number(totals!.month) },
    level: levelFor(Number(totals!.total)),
    streak: { ...streak, activeDays: days.length },
    calendar,
    badges: badgeRows.map((b) => ({ ...b, earned: !!b.awardedAt })),
    // Retos dinámicos: los que dan puntos más misiones según el progreso (los cumplidos pasan a «Cumplidos»).
    challenges: pickChallenges(
      await missionFacts(
        user.id,
        CHALLENGES.map((ch) => ({ ...ch, value: Number(progress[ch.code] ?? 0), reward: ch.period === 'daily' ? 5 : 15 })),
        streak.current,
        active.has(today),
      ),
    ),
    recent,
  }
})
