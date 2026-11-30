/**
 * Motor de motivación. Sin auto-imports de Nuxt: se usa desde la API y desde scripts (tsx).
 *
 * `syncGamification` reconstruye, a partir de los HECHOS de aprendizaje, los días de actividad,
 * los puntos, las insignias y la racha. Es idempotente: los índices únicos (point_ledger, user_badges,
 * activity_days) impiden duplicar recompensas aunque se ejecute muchas veces o en paralelo.
 */
import { and, eq, gt, sql } from 'drizzle-orm'
import type { MySql2Database } from 'drizzle-orm/mysql2'
import type * as schema from '../database/schema'
import { badges, pointLedger, pointRules, streaks, userBadges } from '../database/schema'
import {
  BADGES,
  STREAK_MILESTONES,
  colombiaDate,
  computeStreak,
  type PointRuleCode,
} from '../../shared/utils/gamification'

type Db = MySql2Database<typeof schema>

const CO = sql.raw(`INTERVAL 5 HOUR`) // hora de Colombia = UTC − 5

async function rows<T>(db: Db, q: ReturnType<typeof sql>): Promise<T[]> {
  const [r] = (await db.execute(q)) as unknown as [T[]]
  return r
}

export type SyncResult = {
  pointsGained: number
  awards: { code: PointRuleCode; points: number }[]
  newBadges: { code: string; name: string }[]
  streak: ReturnType<typeof computeStreak>
}

export async function syncGamification(db: Db, userId: number, now: Date = new Date()): Promise<SyncResult> {
  const today = colombiaDate(now)
  const ruleRows = await db.select().from(pointRules).where(eq(pointRules.active, true))
  const rule = (code: PointRuleCode) => ruleRows.find((r) => r.code === code)
  const [{ maxId } = { maxId: 0 }] = await db.select({ maxId: sql<number>`COALESCE(MAX(${pointLedger.id}), 0)` }).from(pointLedger)
  const badgesBefore = new Set((await db.select({ id: userBadges.badgeId }).from(userBadges).where(eq(userBadges.userId, userId))).map((b) => b.id))

  // 1. Días con actividad significativa (lección completada o reto/evaluación entregados).
  await db.execute(sql`
    INSERT IGNORE INTO activity_days (user_id, activity_date, qualifying_event)
    SELECT user_id, DATE(completed_at - ${CO}), 'lesson_completed'
    FROM lesson_progress WHERE user_id = ${userId} AND status = 'completed'`)
  await db.execute(sql`
    INSERT IGNORE INTO activity_days (user_id, activity_date, qualifying_event)
    SELECT at.user_id, DATE(at.submitted_at - ${CO}), 'assessment_submitted'
    FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
    WHERE at.user_id = ${userId} AND at.status = 'submitted' AND a.type <> 'practice'`)

  // 2. Puntos por hechos (INSERT IGNORE + índice único = nunca se repiten).
  const award = async (code: PointRuleCode, sourceType: string, select: ReturnType<typeof sql>) => {
    const r = rule(code)
    if (!r) return
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      SELECT ${userId}, ${r.id}, ${r.points}, ${sourceType}, src.source_id, src.at, DATE_FORMAT(src.at - ${CO}, '%Y-%m')
      FROM (${select}) AS src`)
  }

  await award('LESSON_COMPLETED', 'lesson', sql`
    SELECT lesson_id AS source_id, completed_at AS at FROM lesson_progress
    WHERE user_id = ${userId} AND status = 'completed'`)

  await award('PRACTICE_FIRST_TRY', 'question', sql`
    SELECT aa.question_id AS source_id, MIN(aa.answered_at) AS at
    FROM attempt_answers aa
    JOIN assessment_attempts at ON at.id = aa.attempt_id
    JOIN assessments a ON a.id = at.assessment_id
    WHERE at.user_id = ${userId} AND a.type = 'practice' AND aa.try_number = 1 AND aa.is_correct = 1
    GROUP BY aa.question_id`)

  for (const [code, type] of [['QUIZ_PASSED', 'module_quiz'], ['FINAL_PASSED', 'final_exam']] as const) {
    await award(code, 'assessment', sql`
      SELECT at.assessment_id AS source_id, MIN(at.submitted_at) AS at
      FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
      WHERE at.user_id = ${userId} AND at.passed = 1 AND a.type = ${type}
      GROUP BY at.assessment_id`)
  }

  await award('COURSE_COMPLETED', 'course', sql`
    SELECT course_id AS source_id, completed_at AS at FROM enrollments
    WHERE user_id = ${userId} AND completed_at IS NOT NULL`)

  // 3. Racha (determinista desde activity_days) e hitos de racha.
  const days = (await rows<{ d: string | Date }>(db, sql`SELECT activity_date AS d FROM activity_days WHERE user_id = ${userId} ORDER BY activity_date`)).map(
    (r) => (typeof r.d === 'string' ? r.d : r.d.toISOString()).slice(0, 10),
  )
  const streak = computeStreak(days, today)
  const milestones: { day: string; length: number }[] = []
  for (let i = 0; i < days.length; i++) {
    const len = computeStreak(days.slice(0, i + 1), days[i]!).current
    if (STREAK_MILESTONES.includes(len)) milestones.push({ day: days[i]!, length: len })
  }
  const ms = rule('STREAK_MILESTONE')
  for (const m of milestones) {
    if (!ms) break
    const at = new Date(`${m.day}T17:00:00Z`) // mediodía en Colombia
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      VALUES (${userId}, ${ms.id}, ${ms.points}, 'streak', ${Number(m.day.replaceAll('-', ''))}, ${at}, ${m.day.slice(0, 7)})`)
  }

  // 4. Retos diarios y semanales (calculados por periodo a partir de los hechos).
  const daily = rule('DAILY_CHALLENGE')
  const weekly = rule('WEEKLY_CHALLENGE')
  if (daily) {
    // D_LESSON: ≥1 lección en el día. D_PRACTICE: ≥5 aciertos de práctica al primer intento en el día.
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      SELECT ${userId}, ${daily.id}, ${daily.points}, 'challenge', CAST(DATE_FORMAT(d, '%Y%m%d') AS UNSIGNED) * 10 + 1, at, DATE_FORMAT(d, '%Y-%m')
      FROM (SELECT DATE(completed_at - ${CO}) AS d, MIN(completed_at) AS at FROM lesson_progress
            WHERE user_id = ${userId} AND status = 'completed' GROUP BY d) x`)
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      SELECT ${userId}, ${daily.id}, ${daily.points}, 'challenge', CAST(DATE_FORMAT(d, '%Y%m%d') AS UNSIGNED) * 10 + 2, at, DATE_FORMAT(d, '%Y-%m')
      FROM (SELECT DATE(aa.answered_at - ${CO}) AS d, MAX(aa.answered_at) AS at, COUNT(*) AS n
            FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id JOIN assessments a ON a.id = at.assessment_id
            WHERE at.user_id = ${userId} AND a.type = 'practice' AND aa.try_number = 1 AND aa.is_correct = 1
            GROUP BY d HAVING n >= 5) x`)
  }
  if (weekly) {
    // W_DAYS: ≥3 días activos en la semana ISO. W_PASS: ≥1 reto/evaluación aprobados en la semana.
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      SELECT ${userId}, ${weekly.id}, ${weekly.points}, 'challenge', wk * 10 + 1, TIMESTAMP(third_day, '17:00:00'), DATE_FORMAT(third_day, '%Y-%m')
      FROM (SELECT YEARWEEK(activity_date, 3) AS wk, COUNT(*) AS n,
                   SUBSTRING_INDEX(SUBSTRING_INDEX(GROUP_CONCAT(activity_date ORDER BY activity_date), ',', 3), ',', -1) AS third_day
            FROM activity_days WHERE user_id = ${userId} GROUP BY wk HAVING n >= 3) x`)
    await db.execute(sql`
      INSERT IGNORE INTO point_ledger (user_id, rule_id, points, source_type, source_id, awarded_at, period_month)
      SELECT ${userId}, ${weekly.id}, ${weekly.points}, 'challenge', wk * 10 + 2, at, DATE_FORMAT(at - ${CO}, '%Y-%m')
      FROM (SELECT YEARWEEK(DATE(at.submitted_at - ${CO}), 3) AS wk, MIN(at.submitted_at) AS at
            FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
            WHERE at.user_id = ${userId} AND at.passed = 1 AND a.type IN ('module_quiz', 'final_exam')
            GROUP BY wk) x`)
  }

  // 5. Insignias.
  const badgeRows = await db.select().from(badges)
  const giveBadge = async (code: (typeof BADGES)[number]['code'], at: Date | string | null | undefined) => {
    const b = badgeRows.find((x) => x.code === code)
    if (!b || !at) return
    await db.execute(sql`INSERT IGNORE INTO user_badges (user_id, badge_id, awarded_at) VALUES (${userId}, ${b.id}, ${new Date(at)})`)
  }
  type Facts = {
    firstLesson: Date | null
    answer25: Date | null
    perfect: Date | null
    firstCourse: Date | null
    thirdArea: Date | null
    diagnostic: Date | null
    mockExam: Date | null
    mock70: Date | null
    thirdCourse: Date | null
    mastered10: Date | null
    adaptive50: Date | null
    fiveAreas: Date | null
    fiveCourses: Date | null
    mock90: Date | null
    challenges10: Date | null
  }
  const [facts] = await rows<Facts>(db, sql`
    SELECT
      (SELECT MIN(completed_at) FROM lesson_progress WHERE user_id = ${userId} AND status = 'completed') AS firstLesson,
      (SELECT answered_at FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type = 'practice' ORDER BY aa.answered_at LIMIT 1 OFFSET 24) AS answer25,
      (SELECT MIN(at.submitted_at) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type <> 'practice' AND at.status = 'submitted' AND at.score = at.max_score AND at.max_score > 0) AS perfect,
      (SELECT MIN(completed_at) FROM enrollments WHERE user_id = ${userId} AND completed_at IS NOT NULL) AS firstCourse,
      (SELECT started FROM (SELECT c.area_id, MIN(e.started_at) AS started FROM enrollments e JOIN courses c ON c.id = e.course_id
         WHERE e.user_id = ${userId} GROUP BY c.area_id ORDER BY started LIMIT 1 OFFSET 2) t) AS thirdArea,
      (SELECT MIN(at.submitted_at) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type = 'diagnostic' AND at.status = 'submitted') AS diagnostic,
      (SELECT MIN(at.submitted_at) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type = 'mock_exam' AND at.status = 'submitted') AS mockExam,
      (SELECT MIN(at.submitted_at) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type = 'mock_exam' AND at.status = 'submitted' AND at.max_score > 0 AND at.score >= 0.7 * at.max_score) AS mock70,
      (SELECT completed_at FROM enrollments WHERE user_id = ${userId} AND completed_at IS NOT NULL ORDER BY completed_at LIMIT 1 OFFSET 2) AS thirdCourse,
      (SELECT mastered_at FROM review_items WHERE user_id = ${userId} AND mastered_at IS NOT NULL ORDER BY mastered_at LIMIT 1 OFFSET 9) AS mastered10,
      (SELECT answered_at FROM adaptive_answers WHERE user_id = ${userId} ORDER BY answered_at LIMIT 1 OFFSET 49) AS adaptive50,
      (SELECT started FROM (SELECT c.area_id, MIN(e.started_at) AS started FROM enrollments e JOIN courses c ON c.id = e.course_id
         WHERE e.user_id = ${userId} GROUP BY c.area_id ORDER BY started LIMIT 1 OFFSET 4) t5) AS fiveAreas,
      (SELECT completed_at FROM enrollments WHERE user_id = ${userId} AND completed_at IS NOT NULL ORDER BY completed_at LIMIT 1 OFFSET 4) AS fiveCourses,
      (SELECT MIN(at.submitted_at) FROM assessment_attempts at JOIN assessments a ON a.id = at.assessment_id
         WHERE at.user_id = ${userId} AND a.type = 'mock_exam' AND at.status = 'submitted' AND at.max_score > 0 AND at.score >= 0.9 * at.max_score) AS mock90,
      (SELECT awarded_at FROM point_ledger WHERE user_id = ${userId} AND source_type = 'challenge' ORDER BY awarded_at LIMIT 1 OFFSET 9) AS challenges10`)
  await giveBadge('primera-leccion', facts?.firstLesson)
  await giveBadge('curioso', facts?.answer25)
  await giveBadge('reto-perfecto', facts?.perfect)
  await giveBadge('primer-curso', facts?.firstCourse)
  await giveBadge('explorador', facts?.thirdArea)
  await giveBadge('brujula', facts?.diagnostic)
  await giveBadge('primer-simulacro', facts?.mockExam)
  await giveBadge('simulacro-70', facts?.mock70)
  await giveBadge('tres-cursos', facts?.thirdCourse)
  await giveBadge('memoria-acero', facts?.mastered10)
  await giveBadge('adaptativo-50', facts?.adaptive50)
  await giveBadge('cinco-areas', facts?.fiveAreas)
  await giveBadge('cinco-cursos', facts?.fiveCourses)
  await giveBadge('simulacro-90', facts?.mock90)
  await giveBadge('retos-10', facts?.challenges10)
  const seven = milestones.find((m) => m.length === 7)
  if (seven) await giveBadge('racha-7', `${seven.day}T17:00:00Z`)
  const fourteen = milestones.find((m) => m.length === 14)
  if (fourteen) await giveBadge('racha-14', `${fourteen.day}T17:00:00Z`)
  const thirty = milestones.find((m) => m.length === 30)
  if (thirty) await giveBadge('racha-30', `${thirty.day}T17:00:00Z`)

  // 6. Proyección de la racha.
  const proj = { currentLength: streak.current, bestLength: streak.best, freezesAvailable: streak.freezes, lastActivityDate: streak.lastDate }
  await db.insert(streaks).values({ userId, ...proj }).onDuplicateKeyUpdate({ set: proj })

  // 7. Qué se ganó en esta sincronización (para avisos en pantalla).
  const fresh = await db
    .select({ code: pointRules.code, points: pointLedger.points })
    .from(pointLedger)
    .innerJoin(pointRules, eq(pointRules.id, pointLedger.ruleId))
    .where(and(eq(pointLedger.userId, userId), gt(pointLedger.id, Number(maxId))))
  const after = await db
    .select({ id: userBadges.badgeId, code: badges.code, name: badges.name })
    .from(userBadges)
    .innerJoin(badges, eq(badges.id, userBadges.badgeId))
    .where(eq(userBadges.userId, userId))

  return {
    pointsGained: fresh.reduce((s, r) => s + r.points, 0),
    awards: fresh.map((r) => ({ code: r.code as PointRuleCode, points: r.points })),
    newBadges: after.filter((b) => !badgesBefore.has(b.id)).map(({ code, name }) => ({ code, name })),
    streak,
  }
}
