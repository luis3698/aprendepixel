import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { grades, schoolContentRequests } from '../../../database/schema'

const body = z.object({
  status: z.enum(['received', 'in_progress', 'delivered', 'rejected']).optional(),
  notes: z.string().trim().max(1000).optional(),
  /** Vincula el contenido creado para la solicitud y, si se pide, lo limita al colegio y grados solicitados. */
  link: z.object({ kind: z.enum(['course', 'path', 'test']), key: z.string().min(1).max(120), restrict: z.boolean().default(true) }).optional(),
})

/** PATCH /api/admin/requests/:id — avanza la solicitud y vincula el contenido personalizado. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()
  const [req] = await db.select().from(schoolContentRequests).where(eq(schoolContentRequests.id, id))
  if (!req) throw createError({ statusCode: 404, message: 'Solicitud no encontrada.' })
  const patch: Partial<typeof schoolContentRequests.$inferInsert> = {}
  if (data.status) patch.status = data.status
  if (data.notes !== undefined) patch.notes = data.notes || null
  if (data.link) {
    const target = await contentTarget(data.link.kind, data.link.key)
    if (!target) throw createError({ statusCode: 404, message: 'No existe ese contenido.' })
    patch.courseId = target.column === 'courseId' ? target.id : null
    patch.pathId = target.column === 'pathId' ? target.id : null
    patch.assessmentId = target.column === 'assessmentId' ? target.id : null
    if (data.link.restrict) {
      // Solo lo verá el colegio solicitante, en los grados pedidos.
      const nums = req.gradeNumbers.split(',').map(Number)
      const gradeRows = await db.select({ id: grades.id, n: grades.number }).from(grades)
      await replaceAudience(
        target,
        nums.map((n) => ({ schoolId: req.schoolId, gradeId: gradeRows.find((g) => g.n === n)?.id ?? null })),
      )
    }
    if (!data.status && req.status === 'received') patch.status = 'in_progress'
  }
  if (Object.keys(patch).length) await db.update(schoolContentRequests).set(patch).where(eq(schoolContentRequests.id, id))
  if (Object.keys(patch).length) await audit(event, 'request.update', 'school_request', id, `Actualizó la solicitud ${id}${patch.status ? ` (estado: ${patch.status})` : ''}${data.link ? ' y vinculó contenido' : ''}`)
  return { ok: true }
})
