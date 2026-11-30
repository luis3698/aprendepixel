import { asc, eq } from 'drizzle-orm'
import { competencies, subjectAreas } from '../../database/schema'

/** GET /api/admin/competencies — competencias por área (para los editores de contenido). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  return useDb()
    .select({ code: competencies.code, name: competencies.name, area: subjectAreas.code })
    .from(competencies)
    .innerJoin(subjectAreas, eq(subjectAreas.id, competencies.areaId))
    .orderBy(asc(subjectAreas.id), asc(competencies.code))
})
