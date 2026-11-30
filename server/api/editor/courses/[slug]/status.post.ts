import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { courseReviewEvents, courses } from '../../../../database/schema'

const body = z.object({
  action: z.enum(['submit', 'approve', 'request_changes', 'unpublish', 'archive', 'reopen']),
  note: z.string().trim().max(500).optional().default(''),
})

/**
 * POST /api/editor/courses/:slug/status — mueve el curso en el flujo editorial.
 * Valida la transición, las revisiones automáticas, la nota obligatoria y la regla de los cuatro ojos.
 */
export default defineEventHandler(async (event) => {
  const user = await requireAnyRole(event, ['editor', 'admin'])
  const { action, note } = body.parse(await readBody(event))
  const t = COURSE_TRANSITIONS[action]
  if (t.needsNote && note.length < 5) throw createError({ statusCode: 400, message: 'Escribe el motivo (al menos 5 caracteres): queda en el historial.' })
  const db = useDb()

  const [found] = await db.select({ id: courses.id }).from(courses).where(eq(courses.slug, getRouterParam(event, 'slug') ?? ''))
  if (!found) throw createError({ statusCode: 404, message: 'Curso no encontrado' })

  // Las revisiones solo leen contenido; se calculan antes de la transacción.
  if (t.needsChecks && !checksPass(await courseChecks(found.id))) {
    throw createError({ statusCode: 409, message: 'El curso tiene errores en las revisiones automáticas. Corrígelos antes de continuar.' })
  }
  const isAdmin = (await getUserRoles(user.id)).includes('admin')

  const result = await db.transaction(async (tx) => {
    // Bloqueo de la fila: dos editores no pueden mover el mismo curso a la vez.
    const [row] = await tx.select({ id: courses.id, status: courses.status }).from(courses).where(eq(courses.id, found.id)).for('update')
    if (!row || !t.from.includes(row.status)) {
      throw createError({ statusCode: 409, message: `El curso está «${COURSE_STATUS_LABELS[row?.status ?? 'draft']}»: esa acción ya no aplica. Recarga la página.` })
    }
    // Regla de los cuatro ojos: se comprueba con la fila bloqueada, para que nadie reenvíe el curso entre la revisión y la aprobación.
    if (action === 'approve') {
      const blocker = approvalBlocker(user.id, await lastSubmitter(row.id, tx), isAdmin)
      if (blocker) throw createError({ statusCode: 403, message: blocker })
    }
    await tx
      .update(courses)
      .set({ status: t.to, ...(action === 'approve' ? { reviewedAt: new Date() } : {}) })
      .where(eq(courses.id, row.id))
    await tx.insert(courseReviewEvents).values({ courseId: row.id, fromStatus: row.status, toStatus: t.to, action, actorUserId: user.id, note: note || null })
    return { status: t.to }
  })
  await audit(event, `course.${action}`, 'course', getRouterParam(event, 'slug') ?? '', `Curso ${getRouterParam(event, 'slug')}: ${action} → ${t.to}${note ? ` («${note.slice(0, 120)}»)` : ''}`)
  return result
})
