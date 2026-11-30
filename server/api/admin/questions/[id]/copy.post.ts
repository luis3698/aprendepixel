import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { adminContent, assessments, questions } from '../../../../database/schema'
import { exportQuestionById, exportTest } from '../../../../content/exporter'

/**
 * POST /api/admin/questions/:id/copy — reutiliza una pregunta del banco en un diagnóstico o simulacro.
 * Se agrega una copia al final de la prueba (con su respuesta, explicación y competencia), usando el mismo
 * guardado que el editor de contenido, así la prueba se puede seguir editando sin perderla.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const { testKey } = await readValidated(event, z.object({ testKey: z.string().min(3).max(60) }))
  const db = useDb()
  const [q] = await db.select({ id: questions.id, publicId: questions.publicId }).from(questions).where(eq(questions.publicId, getRouterParam(event, 'id') ?? ''))
  if (!q) throw createError({ statusCode: 404, message: 'Pregunta no encontrada.' })
  const [test] = await db.select({ id: assessments.id }).from(assessments).where(and(isNull(assessments.courseId), eq(assessments.key, testKey)))
  if (!test) throw createError({ statusCode: 404, message: 'Prueba no encontrada.' })

  const question = (await exportQuestionById(db, q.id)) as Record<string, unknown> | null
  if (!question) throw createError({ statusCode: 400, message: 'No se pudo leer la pregunta.' })
  if (!question.competency) throw createError({ statusCode: 400, message: 'Esta pregunta no tiene competencia asignada; las pruebas la necesitan para dar resultados por área.' })

  // Versión actual de la prueba: la guardada en el panel o la exportada de la base de datos.
  const [saved] = await db.select({ data: adminContent.data }).from(adminContent).where(and(eq(adminContent.kind, 'test'), eq(adminContent.key, testKey)))
  const current = ((saved?.data as Record<string, unknown> | undefined) ?? (await exportTest(db, testKey))) as { questions: { key: string; stem: string }[] } & Record<string, unknown>
  if (current.questions.some((x) => x.stem === question.stem)) throw createError({ statusCode: 409, message: 'Esa prueba ya tiene esta pregunta.' })
  const newKey = `banco-${q.publicId.slice(-10).toLowerCase()}`
  const next = { ...current, questions: [...current.questions, { ...question, key: newKey, points: 1 }] }
  delete (next as Record<string, unknown>).status
  delete (next as Record<string, unknown>).isPublished
  await saveTest(next, admin.id, { create: false, key: testKey })
  await audit(event, 'question.copy', 'question', q.publicId, `Agregó una pregunta del banco a la prueba «${testKey}»`)
  return { ok: true, questions: next.questions.length }
})
