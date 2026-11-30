/** POST /api/admin/content/:kind — crea un curso (borrador), prueba (sin publicar) o ruta (borrador). */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'admin')
  const kind = getRouterParam(event, 'kind')
  const body = await readBody(event)
  if (kind === 'courses') {
    const r = await saveCourse(body, user.id, { create: true })
    await audit(event, 'content.create', 'courses', String((r as { slug?: string; key?: string }).slug ?? (r as { key?: string }).key ?? ''), `Creó curso`)
    return r
  }
  if (kind === 'tests') {
    const r = await saveTest(body, user.id, { create: true })
    await audit(event, 'content.create', 'tests', String((r as { slug?: string; key?: string }).slug ?? (r as { key?: string }).key ?? ''), `Creó prueba`)
    return r
  }
  if (kind === 'paths') {
    const r = await savePath(body, user.id, { create: true })
    await audit(event, 'content.create', 'paths', String((r as { slug?: string; key?: string }).slug ?? (r as { key?: string }).key ?? ''), `Creó ruta`)
    return r
  }
  throw createError({ statusCode: 404, message: 'Tipo de contenido desconocido.' })
})
