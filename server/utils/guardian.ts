import type { H3Event } from 'h3'
import { and, eq } from 'drizzle-orm'
import { guardianLinks, users } from '../database/schema'

/** Estudiante vinculado (activo) al acudiente en sesión; 404 si no existe el vínculo. */
export async function getLinkedStudent(event: H3Event) {
  const guardian = await requireRole(event, 'guardian')
  const [row] = await useDb()
    .select({ studentId: users.id })
    .from(guardianLinks)
    .innerJoin(users, eq(users.id, guardianLinks.studentUserId))
    .where(and(eq(guardianLinks.guardianUserId, guardian.id), eq(guardianLinks.status, 'active'), eq(users.publicId, getRouterParam(event, 'id') ?? '')))
  if (!row) throw createError({ statusCode: 404, statusMessage: 'Estudiante no encontrado.' })
  return { guardian, studentId: row.studentId }
}
