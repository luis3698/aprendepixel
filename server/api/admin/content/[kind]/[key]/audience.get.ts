import { eq } from 'drizzle-orm'
import { contentAudiences, grades, municipalities, schools } from '../../../../../database/schema'

/** GET /api/admin/content/:kind/:key/audience — colegios y grados que pueden ver el contenido (vacío = todos). */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const target = await contentTarget(getRouterParam(event, 'kind') ?? '', getRouterParam(event, 'key') ?? '')
  if (!target) throw createError({ statusCode: 404, statusMessage: 'Contenido no encontrado.' })
  const rules = await useDb()
    .select({ schoolId: contentAudiences.schoolId, schoolName: schools.name, municipality: municipalities.name, grade: grades.number })
    .from(contentAudiences)
    .leftJoin(schools, eq(schools.id, contentAudiences.schoolId))
    .leftJoin(municipalities, eq(municipalities.id, schools.municipalityId))
    .leftJoin(grades, eq(grades.id, contentAudiences.gradeId))
    .where(eq(contentAudiences[target.column], target.id))
  return { rules }
})
