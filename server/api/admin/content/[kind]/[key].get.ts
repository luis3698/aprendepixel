import { eq, and } from 'drizzle-orm'
import { adminContent } from '../../../../database/schema'
import { exportCourse, exportPath, exportTest } from '../../../../content/exporter'

const KINDS = { courses: 'course', tests: 'test', paths: 'path' } as const

/**
 * GET /api/admin/content/:kind/:key — contenido en formato editable (el mismo JSON de content/).
 * Si ya se editó en el panel, se devuelve esa versión; si no, se exporta de la base de datos.
 */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const kind = KINDS[getRouterParam(event, 'kind') as keyof typeof KINDS]
  const key = getRouterParam(event, 'key') ?? ''
  if (!kind) throw createError({ statusCode: 404, statusMessage: 'Tipo de contenido desconocido.' })
  const db = useDb()
  const fresh = kind === 'course' ? await exportCourse(db, key) : kind === 'test' ? await exportTest(db, key) : await exportPath(db, key)
  if (!fresh) throw createError({ statusCode: 404, statusMessage: 'Contenido no encontrado.' })
  const [saved] = await db.select({ data: adminContent.data }).from(adminContent).where(and(eq(adminContent.kind, kind), eq(adminContent.key, key)))
  // Estado real (borrador/publicado) siempre desde la base de datos.
  const live = fresh as Record<string, unknown>
  const data = saved ? { ...(saved.data as Record<string, unknown>), status: live.status, isPublished: live.isPublished } : fresh
  return { kind, key, managedByPanel: !!saved, data }
})
