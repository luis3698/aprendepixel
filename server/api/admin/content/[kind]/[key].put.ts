/** PUT /api/admin/content/:kind/:key — guarda cambios de un curso, prueba o ruta existente. */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'admin')
  const kind = getRouterParam(event, 'kind')
  const key = getRouterParam(event, 'key') ?? ''
  const body = await readBody(event)
  if (kind === 'courses') return saveCourse(body, user.id, { create: false, slug: key })
  if (kind === 'tests') return saveTest(body, user.id, { create: false, key })
  if (kind === 'paths') return savePath(body, user.id, { create: false, slug: key })
  throw createError({ statusCode: 404, statusMessage: 'Tipo de contenido desconocido.' })
})
