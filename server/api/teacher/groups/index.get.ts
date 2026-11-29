import { and, desc, eq, isNull, sql } from 'drizzle-orm'
import { classGroupAssignments, classGroupMembers, classGroups } from '../../../database/schema'

/** GET /api/teacher/groups — grupos activos del docente. */
export default defineEventHandler(async (event) => {
  const teacher = await requireRole(event, 'teacher')
  const rows = await useDb()
    .select({
      id: classGroups.publicId,
      name: classGroups.name,
      joinCode: classGroups.joinCode,
      createdAt: classGroups.createdAt,
      members: sql<number>`(SELECT COUNT(*) FROM ${classGroupMembers} WHERE ${classGroupMembers.groupId} = ${classGroups.id})`,
      assignments: sql<number>`(SELECT COUNT(*) FROM ${classGroupAssignments} WHERE ${classGroupAssignments.groupId} = ${classGroups.id})`,
    })
    .from(classGroups)
    .where(and(eq(classGroups.teacherUserId, teacher.id), isNull(classGroups.archivedAt)))
    .orderBy(desc(classGroups.createdAt))
  return rows.map((r) => ({ ...r, members: Number(r.members), assignments: Number(r.assignments) }))
})
