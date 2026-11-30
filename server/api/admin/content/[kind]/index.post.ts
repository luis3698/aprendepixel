/** POST /api/admin/content/:kind — crea un curso (borrador), prueba (sin publicar) o ruta (borrador). */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'admin')
  const kind = getRouterParam(event, 'kind')
  const body = await readBody(event)
  if (kind === 'courses') return saveCourse(body, user.id, { create: true })
  if (kind === 'tests') return saveTest(body, user.id, { create: true })
  if (kind === 'paths') return savePath(body, user.id, { create: true })
  throw createError({ statusCode: 404, statusMessage: 'Tipo de contenido desconocido.' })
})
