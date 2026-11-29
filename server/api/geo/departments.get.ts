import { asc } from 'drizzle-orm'
import { departments } from '../../database/schema'

/** GET /api/geo/departments — catálogo DIVIPOLA (público, cacheable). */
export default defineCachedEventHandler(
  async () =>
    useDb().select({ code: departments.daneCode, name: departments.name }).from(departments).orderBy(asc(departments.name)),
  { maxAge: 60 * 60 * 24, name: 'geo-departments' },
)
