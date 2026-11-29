import { and, asc, eq, inArray, sql } from 'drizzle-orm'
import { avatars, classGroupAssignments, classGroupMembers, courses, enrollments, grades, lessons, modules, profiles, users } from '../database/schema'

type OwnedGroup = Awaited<ReturnType<typeof getOwnedGroup>>['group']

/**
 * Avance de cada estudiante del grupo en los cursos asignados (lo usan el panel y las exportaciones).
 * Solo alias y avatar del estudiante: nunca correo ni otros datos personales.
 */
export async function buildGroupReport(group: OwnedGroup) {
  const db = useDb()

  const [gradeRow] = group.gradeId ? await db.select({ n: grades.number }).from(grades).where(eq(grades.id, group.gradeId)) : []
  const assigned = await db
    .select({
      courseId: courses.id,
      slug: courses.slug,
      title: courses.title,
      dueDate: classGroupAssignments.dueDate,
      lessonCount: sql<number>`(SELECT COUNT(*) FROM ${lessons} JOIN ${modules} ON ${modules.id} = ${lessons.moduleId} WHERE ${modules.courseId} = ${courses.id})`,
    })
    .from(classGroupAssignments)
    .innerJoin(courses, eq(courses.id, classGroupAssignments.courseId))
    .where(eq(classGroupAssignments.groupId, group.id))
    .orderBy(asc(classGroupAssignments.createdAt))

  const members = await db
    .select({ userId: users.id, publicId: users.publicId, alias: profiles.alias, avatar: avatars.code, joinedAt: classGroupMembers.joinedAt })
    .from(classGroupMembers)
    .innerJoin(users, eq(users.id, classGroupMembers.studentUserId))
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(avatars, eq(avatars.id, profiles.avatarId))
    .where(eq(classGroupMembers.groupId, group.id))
    .orderBy(asc(profiles.alias))

  const userIds = members.map((m) => m.userId)
  const courseIds = assigned.map((a) => a.courseId)
  const done = await lessonsDoneBy(userIds, courseIds)
  const completed = userIds.length && courseIds.length
    ? await db
        .select({ u: enrollments.userId, c: enrollments.courseId })
        .from(enrollments)
        .where(and(inArray(enrollments.userId, userIds), inArray(enrollments.courseId, courseIds), sql`${enrollments.completedAt} IS NOT NULL`))
    : []
  const lastActivity = userIds.length
    ? await db.select({ u: enrollments.userId, at: sql<Date>`MAX(${enrollments.lastActivityAt})` }).from(enrollments).where(inArray(enrollments.userId, userIds)).groupBy(enrollments.userId)
    : []

  const pct = (u: number, a: (typeof assigned)[number]) => {
    const total = Number(a.lessonCount)
    return total ? Math.round(((done.get(`${u}:${a.courseId}`) ?? 0) / total) * 100) : 0
  }
  const tests = await assignedTests([group.id])
  const results = await latestTestResults(userIds, tests)
  const rows = members.map((m) => {
    const progress = assigned.map((a) => ({ slug: a.slug, pct: pct(m.userId, a), completed: completed.some((c) => c.u === m.userId && c.c === a.courseId) }))
    const testResults = tests.map((t) => {
      const r = results.get(`${m.userId}:${t.assessmentId}`)
      return { key: t.key, pct: r?.pct ?? null, submittedAt: r?.submittedAt ?? null, late: r?.late ?? false }
    })
    return {
      id: m.publicId,
      alias: m.alias,
      avatar: m.avatar,
      joinedAt: m.joinedAt,
      lastActivityAt: lastActivity.find((l) => l.u === m.userId)?.at ?? null,
      progress,
      tests: testResults,
      overallPct: progress.length ? Math.round(progress.reduce((s, p) => s + p.pct, 0) / progress.length) : null,
    }
  })

  return {
    id: group.publicId,
    name: group.name,
    joinCode: group.joinCode,
    gradeNumber: gradeRow?.n ?? null,
    assignments: assigned.map((a) => {
      const values = rows.map((r) => r.progress.find((p) => p.slug === a.slug)!)
      return {
        slug: a.slug,
        title: a.title,
        dueDate: a.dueDate,
        lessonCount: Number(a.lessonCount),
        avgPct: values.length ? Math.round(values.reduce((s, v) => s + v.pct, 0) / values.length) : 0,
        completedCount: values.filter((v) => v.completed).length,
        startedCount: values.filter((v) => v.pct > 0).length,
      }
    }),
    tests: tests.map((t) => {
      const done = rows.map((r) => r.tests.find((x) => x.key === t.key)!).filter((x) => x.pct !== null)
      return {
        key: t.key,
        title: t.title,
        type: t.type,
        dueDate: t.dueDate,
        submittedCount: done.length,
        avgPct: done.length ? Math.round(done.reduce((s, x) => s + x.pct!, 0) / done.length) : null,
      }
    }),
    members: rows,
  }
}
