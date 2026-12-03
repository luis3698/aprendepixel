import { and, asc, eq, inArray, isNull, sql } from 'drizzle-orm'
import { classGroupAssignments, classGroupMembers, classGroups, courses, profiles } from '../../database/schema'
import { refuerzosDe } from '../../utils/reinforcement'

/** GET /api/groups/mine — grupos del estudiante con sus cursos asignados y su propio avance. */
export default defineEventHandler(async (event) => {
  const student = await requireUser(event)
  const db = useDb()
  const groups = await db
    .select({ id: classGroups.id, publicId: classGroups.publicId, name: classGroups.name, teacherAlias: profiles.alias })
    .from(classGroupMembers)
    .innerJoin(classGroups, eq(classGroups.id, classGroupMembers.groupId))
    .innerJoin(profiles, eq(profiles.userId, classGroups.teacherUserId))
    .where(and(eq(classGroupMembers.studentUserId, student.id), isNull(classGroups.archivedAt)))
    .orderBy(asc(classGroups.name))
  if (!groups.length) return []

  const assigned = await db
    .select({ groupId: classGroupAssignments.groupId, courseId: courses.id, slug: courses.slug, title: courses.title, dueDate: classGroupAssignments.dueDate })
    .from(classGroupAssignments)
    .innerJoin(courses, eq(courses.id, classGroupAssignments.courseId))
    .where(inArray(classGroupAssignments.groupId, groups.map((g) => g.id)))
  const progress = await courseProgressMap(student.id, [...new Set(assigned.map((a) => a.courseId))])
  const today = colombiaDate()
  const tests = await assignedTests(groups.map((g) => g.id))
  const results = await latestTestResults([student.id], tests)
  const refuerzos = await refuerzosDe(sql`r.student_user_id = ${student.id}`)

  return groups.map((g) => ({
    id: g.publicId,
    name: g.name,
    teacherAlias: g.teacherAlias,
    refuerzos: refuerzos
      .filter((r) => r.groupId === g.id)
      .map((r) => ({ competencia: r.competencia, lessonTitle: r.lessonTitle, courseTitle: r.courseTitle, link: `/cursos/${r.courseSlug}/leccion/${r.lessonKey}`, completed: r.completed })),
    assignments: assigned
      .filter((a) => a.groupId === g.id)
      .map((a) => {
        const p = progress.get(a.courseId)
        const pct = p?.total ? Math.round((p.done / p.total) * 100) : 0
        return { slug: a.slug, title: a.title, dueDate: a.dueDate, pct, completed: !!p?.completed, overdue: !!a.dueDate && a.dueDate < today && !p?.completed }
      }),
    tests: tests
      .filter((t) => t.groupId === g.id)
      .map((t) => {
        const r = results.get(`${student.id}:${t.assessmentId}`)
        return {
          key: t.key,
          title: t.title,
          type: t.type,
          dueDate: t.dueDate,
          pct: r?.pct ?? null,
          done: !!r,
          overdue: !!t.dueDate && t.dueDate < today && !r,
        }
      }),
  }))
})
