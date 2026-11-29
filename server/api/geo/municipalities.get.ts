import { asc, eq } from 'drizzle-orm'
import { departments, municipalities } from '../../database/schema'

/** GET /api/geo/municipalities?department=05 — municipios de un departamento. */
export default defineCachedEventHandler(
  async (event) => {
    const dept = String(getQuery(event).department ?? '')
    if (!/^\d{2}$/.test(dept)) throw createError({ statusCode: 400, statusMessage: 'Departamento inválido.' })
    return useDb()
      .select({ code: municipalities.daneCode, name: municipalities.name, kind: municipalities.kind })
      .from(municipalities)
      .innerJoin(departments, eq(departments.id, municipalities.departmentId))
      .where(eq(departments.daneCode, dept))
      .orderBy(asc(municipalities.name))
  },
  { maxAge: 60 * 60 * 24, name: 'geo-municipalities', getKey: (e) => String(getQuery(e).department ?? '') },
)
