/** PUT /api/admin/content/:kind/:key — guarda cambios de un curso, prueba o ruta existente. */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'admin')
  const kind = getRouterParam(event, 'kind')
  const key = getRouterParam(event, 'key') ?? ''
  const body = await readBody(event)
  if (kind === 'courses') {
    const r = await saveCourse(body, user.id, { create: false, slug: key })
    await audit(event, 'content.save', 'courses', key, `Guardó cambios en curso ${key}`)
    return r
  }
  if (kind === 'tests') {
    const r = await saveTest(body, user.id, { create: false, key })
    await audit(event, 'content.save', 'tests', key, `Guardó cambios en prueba ${key}`)
    return r
  }
  if (kind === 'paths') {
    const r = await savePath(body, user.id, { create: false, slug: key })
    await audit(event, 'content.save', 'paths', key, `Guardó cambios en ruta ${key}`)
    return r
  }
  throw createError({ statusCode: 404, message: 'Tipo de contenido desconocido.' })
})
