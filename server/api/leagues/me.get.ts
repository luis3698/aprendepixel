import { tablaLiga } from '../../utils/leagues'

/** GET /api/leagues/me — liga semanal del estudiante: su grupo, zonas de ascenso y descenso, y el resultado de la semana anterior. */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'student')
  return tablaLiga(user.id)
})
