import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { classGroups } from '../../../../database/schema'

/** PATCH /api/teacher/groups/:id — renombrar, generar un código nuevo o archivar el grupo. */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const data = await readValidated(
    event,
    z.object({ name: z.string().trim().min(2).max(80).optional(), regenerateCode: z.boolean().optional(), archive: z.boolean().optional() }),
  )
  const set: Partial<typeof classGroups.$inferInsert> = {}
  if (data.name) set.name = data.name
  if (data.regenerateCode) set.joinCode = await uniqueJoinCode()
  if (data.archive) set.archivedAt = new Date()
  if (Object.keys(set).length) await useDb().update(classGroups).set(set).where(eq(classGroups.id, group.id))
  return { ok: true, joinCode: set.joinCode ?? group.joinCode }
})
