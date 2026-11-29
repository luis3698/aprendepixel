import { and, asc, eq, like } from 'drizzle-orm'
import { municipalities, schools } from '../../database/schema'

/** GET /api/geo/schools?municipality=05001&q=san — colegios activos de un municipio. */
export default defineEventHandler(async (event) => {
  const { municipality, q } = getQuery(event)
  const code = String(municipality ?? '')
  if (!/^\d{5}$/.test(code)) throw createError({ statusCode: 400, statusMessage: 'Municipio inválido.' })
  const search = normalizeName(String(q ?? '')).slice(0, 60)

  return useDb()
    .select({ id: schools.id, name: schools.name, sector: schools.sector })
    .from(schools)
    .innerJoin(municipalities, eq(municipalities.id, schools.municipalityId))
    .where(
      and(
        eq(municipalities.daneCode, code),
        eq(schools.status, 'active'),
        search ? like(schools.normalizedName, `%${search.replace(/[%_\\]/g, '\\$&')}%`) : undefined,
      ),
    )
    .orderBy(asc(schools.name))
    .limit(50)
})
