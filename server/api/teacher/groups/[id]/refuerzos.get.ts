import { sql } from 'drizzle-orm'
import { refuerzosDe } from '../../../../utils/reinforcement'

/** GET /api/teacher/groups/:id/refuerzos — refuerzos asignados en el grupo, con su estado (solo alias del estudiante). */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const items = await refuerzosDe(sql`r.group_id = ${group.id}`)
  return { items }
})
