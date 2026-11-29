import { and, eq, isNull, sql } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { classGroups, grades, profiles } from '../../../database/schema'

const MAX_GROUPS = 30

/** POST /api/teacher/groups — crea un grupo con código para unirse. */
export default defineEventHandler(async (event) => {
  const teacher = await requireRole(event, 'teacher')
  const data = await readValidated(
    event,
    z.object({
      name: z.string().trim().min(2, 'Escribe un nombre para el grupo.').max(80),
      gradeNumber: z.number().int().min(1).max(11).nullable().optional(),
    }),
  )
  const db = useDb()
  const [{ n }] = (await db
    .select({ n: sql<number>`COUNT(*)` })
    .from(classGroups)
    .where(and(eq(classGroups.teacherUserId, teacher.id), isNull(classGroups.archivedAt)))) as [{ n: number }]
  if (Number(n) >= MAX_GROUPS) throw createError({ statusCode: 409, statusMessage: `Puedes tener hasta ${MAX_GROUPS} grupos activos.` })

  const [grade] = data.gradeNumber ? await db.select({ id: grades.id }).from(grades).where(eq(grades.number, data.gradeNumber)) : []
  const [profile] = await db.select({ schoolId: profiles.schoolId }).from(profiles).where(eq(profiles.userId, teacher.id))
  const publicId = ulid()
  const joinCode = await uniqueJoinCode()
  await db.insert(classGroups).values({
    publicId,
    teacherUserId: teacher.id,
    name: data.name,
    joinCode,
    gradeId: grade?.id ?? null,
    schoolId: profile?.schoolId ?? null,
  })
  return { id: publicId, joinCode }
})
