import { sql } from 'drizzle-orm'
import { alertasRecientes } from '../../../../utils/early-alerts'

/** GET /api/teacher/groups/:id/alertas — alertas tempranas (últimos 14 días) de los estudiantes del grupo. */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  return { items: await alertasRecientes(sql`u.id IN (SELECT student_user_id FROM class_group_members WHERE group_id = ${group.id})`) }
})
