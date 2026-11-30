import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { assessments, learningPaths } from '../../../../../database/schema'

/**
 * PATCH /api/admin/content/:kind/:key/publish { published } — publica o retira pruebas y rutas.
 * (Los cursos usan el flujo de revisión: borrador → revisión → publicado.)
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { published } = await readValidated(event, z.object({ published: z.boolean() }))
  const kind = getRouterParam(event, 'kind')
  const key = getRouterParam(event, 'key') ?? ''
  const db = useDb()
  if (kind === 'tests') {
    const [r] = await db.update(assessments).set({ isPublished: published }).where(and(isNull(assessments.courseId), eq(assessments.key, key)))
    if (!r.affectedRows) throw createError({ statusCode: 404, message: 'Prueba no encontrada.' })
  } else if (kind === 'paths') {
    const [r] = await db.update(learningPaths).set({ status: published ? 'published' : 'draft' }).where(eq(learningPaths.slug, key))
    if (!r.affectedRows) throw createError({ statusCode: 404, message: 'Ruta no encontrada.' })
  } else {
    throw createError({ statusCode: 400, message: 'Los cursos se publican con el flujo de revisión.' })
  }
  await audit(event, published ? 'content.publish' : 'content.unpublish', String(kind), key, `${published ? 'Publicó' : 'Despublicó'} ${kind}/${key}`)
  return { ok: true }
})
