import { and, eq } from 'drizzle-orm'
import { guardianLinks, profiles, users } from '../../database/schema'

/** GET /api/guardian/my-guardians — vista del ESTUDIANTE: quién puede ver su progreso. */
export default defineEventHandler(async (event) => {
  const student = await requireUser(event)
  return useDb()
    .select({ id: users.publicId, alias: profiles.alias, linkedAt: guardianLinks.linkedAt })
    .from(guardianLinks)
    .innerJoin(users, eq(users.id, guardianLinks.guardianUserId))
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .where(and(eq(guardianLinks.studentUserId, student.id), eq(guardianLinks.status, 'active')))
})
