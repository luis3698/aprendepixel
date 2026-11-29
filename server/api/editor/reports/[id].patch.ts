import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { questionReports } from '../../../database/schema'

/** PATCH /api/editor/reports/:id — marca un reporte como resuelto o descartado (o lo reabre). */
export default defineEventHandler(async (event) => {
  const editor = await requireAnyRole(event, ['editor', 'admin'])
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id) || id <= 0) throw createError({ statusCode: 404, statusMessage: 'Reporte no encontrado.' })
  const { status, note } = await readValidated(
    event,
    z.object({
      status: z.enum(['open', 'resolved', 'dismissed']),
      note: z.string().trim().max(500).optional().transform((v) => v || null),
    }),
  )
  const closing = status !== 'open'
  const res = await useDb()
    .update(questionReports)
    .set({
      status,
      resolutionNote: closing ? note : null,
      resolvedAt: closing ? new Date() : null,
      resolvedByUserId: closing ? editor.id : null,
    })
    .where(eq(questionReports.id, id))
  if (!res[0].affectedRows) throw createError({ statusCode: 404, statusMessage: 'Reporte no encontrado.' })
  return { ok: true }
})
