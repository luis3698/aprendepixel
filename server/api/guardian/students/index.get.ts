import { and, desc, eq, sql } from 'drizzle-orm'
import {
  activityDays,
  assessmentAttempts,
  assessments,
  avatars,
  courses,
  enrollments,
  grades,
  guardianLinks,
  pointLedger,
  profiles,
  schools,
  users,
} from '../../../database/schema'
import { alertasRecientes, resumenSemanal } from '../../../utils/early-alerts'

/** GET /api/guardian/students — resumen del progreso de cada estudiante vinculado al acudiente. */
export default defineEventHandler(async (event) => {
  const guardian = await requireRole(event, 'guardian')
  const db = useDb()
  const today = colombiaDate()
  const month = colombiaMonth()

  const students = await db
    .select({
      userId: users.id,
      id: users.publicId,
      alias: profiles.alias,
      avatar: avatars.code,
      grade: grades.number,
      schoolName: schools.name,
      rankingVisibility: profiles.rankingVisibility,
      linkedAt: guardianLinks.linkedAt,
    })
    .from(guardianLinks)
    .innerJoin(users, eq(users.id, guardianLinks.studentUserId))
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(avatars, eq(avatars.id, profiles.avatarId))
    .leftJoin(grades, eq(grades.id, profiles.gradeId))
    .leftJoin(schools, eq(schools.id, profiles.schoolId))
    .where(and(eq(guardianLinks.guardianUserId, guardian.id), eq(guardianLinks.status, 'active')))

  return Promise.all(
    students.map(async ({ userId, ...s }) => {
      const [[pts], days, courseRows, diag, alertas, semana] = await Promise.all([
        db
          .select({
            total: sql<number>`COALESCE(SUM(${pointLedger.points}), 0)`,
            month: sql<number>`COALESCE(SUM(CASE WHEN ${pointLedger.periodMonth} = ${month} THEN ${pointLedger.points} END), 0)`,
          })
          .from(pointLedger)
          .where(eq(pointLedger.userId, userId)),
        db.select({ d: activityDays.activityDate }).from(activityDays).where(eq(activityDays.userId, userId)),
        db
          .select({ id: courses.id, slug: courses.slug, title: courses.title, completedAt: enrollments.completedAt, lastActivityAt: enrollments.lastActivityAt })
          .from(enrollments)
          .innerJoin(courses, eq(courses.id, enrollments.courseId))
          .where(eq(enrollments.userId, userId))
          .orderBy(desc(enrollments.lastActivityAt)),
        db
          .select({ score: assessmentAttempts.score, max: assessmentAttempts.maxScore, at: assessmentAttempts.submittedAt, title: assessments.title })
          .from(assessmentAttempts)
          .innerJoin(assessments, eq(assessments.id, assessmentAttempts.assessmentId))
          .where(and(eq(assessmentAttempts.userId, userId), eq(assessmentAttempts.status, 'submitted'), eq(assessments.type, 'diagnostic')))
          .orderBy(desc(assessmentAttempts.submittedAt))
          .limit(1),
        alertasRecientes(sql`u.id = ${userId}`),
        resumenSemanal(userId),
      ])
      const dates = days.map((d) => String(d.d).slice(0, 10))
      const streak = computeStreak(dates, today)
      const progress = await courseProgressMap(userId, courseRows.map((c) => c.id))
      const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).filter((d) => dates.includes(d)).length
      return {
        ...s,
        points: { total: Number(pts!.total), month: Number(pts!.month) },
        level: levelFor(Number(pts!.total)),
        streak: { current: streak.current, best: streak.best, status: streak.status },
        activeDaysLast7: last7,
        lastActivityAt: courseRows[0]?.lastActivityAt ?? null,
        courses: courseRows.map((c) => {
          const p = progress.get(c.id)
          return { slug: c.slug, title: c.title, completed: !!c.completedAt, pct: p?.total ? Math.round((p.done / p.total) * 100) : 0 }
        }),
        alertas: alertas.map(({ studentId: _s, alias: _a, ...a }) => a),
        semana,
        diagnostic: diag[0] ? { title: diag[0].title, pct: diag[0].max ? Math.round(((diag[0].score ?? 0) / diag[0].max) * 100) : 0, at: diag[0].at } : null,
      }
    }),
  )
})
