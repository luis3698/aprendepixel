import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { classGroupMembers, classGroups } from '../../database/schema'

/** POST /api/groups/join — el estudiante se une a un grupo con el código que le dio su docente. */
export default defineEventHandler(async (event) => {
  const student = await requireRole(event, 'student')
  const { code } = await readValidated(event, z.object({ code: codeSchema }))
  await assertRateLimit(event, 'join_code', String(student.id))

  const db = useDb()
  const [group] = await db.select().from(classGroups).where(and(eq(classGroups.joinCode, code), isNull(classGroups.archivedAt)))
  // Mensaje genérico: no revela si el código existió alguna vez.
  if (!group) throw createError({ statusCode: 404, statusMessage: 'No encontramos un grupo activo con ese código. Revísalo con tu docente.' })
  if (group.teacherUserId === student.id) throw createError({ statusCode: 400, statusMessage: 'No puedes unirte a tu propio grupo.' })

  await db.insert(classGroupMembers).values({ groupId: group.id, studentUserId: student.id, joinedAt: new Date() }).onDuplicateKeyUpdate({ set: { groupId: group.id } })
  return { ok: true, group: { id: group.publicId, name: group.name } }
})
