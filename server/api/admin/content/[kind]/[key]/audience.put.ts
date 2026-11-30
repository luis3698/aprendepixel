import { inArray } from 'drizzle-orm'
import { z } from 'zod'
import { grades, schools } from '../../../../../database/schema'

const body = z.object({
  rules: z
    .array(z.object({ schoolId: z.number().int().positive().nullable(), grade: z.number().int().min(1).max(11).nullable() }))
    .max(200)
    .refine((r) => r.every((x) => x.schoolId !== null || x.grade !== null), 'Cada regla necesita un colegio, un grado o ambos.'),
})

/** PUT /api/admin/content/:kind/:key/audience — define quién puede ver el contenido personalizado. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const { rules } = await readValidated(event, body)
  const target = await contentTarget(getRouterParam(event, 'kind') ?? '', getRouterParam(event, 'key') ?? '')
  if (!target) throw createError({ statusCode: 404, message: 'Contenido no encontrado.' })
  const db = useDb()
  const schoolIds = [...new Set(rules.map((r) => r.schoolId).filter((x): x is number => x !== null))]
  if (schoolIds.length) {
    const found = await db.select({ id: schools.id }).from(schools).where(inArray(schools.id, schoolIds))
    if (found.length !== schoolIds.length) throw createError({ statusCode: 400, message: 'Algún colegio no existe.' })
  }
  const gradeRows = await db.select({ id: grades.id, n: grades.number }).from(grades)
  const gradeId = (n: number | null) => (n === null ? null : (gradeRows.find((g) => g.n === n)?.id ?? null))
  // Sin reglas repetidas.
  const unique = [...new Map(rules.map((r) => [`${r.schoolId}-${r.grade}`, { schoolId: r.schoolId, gradeId: gradeId(r.grade) }])).values()]
  await replaceAudience(target, unique)
  await audit(event, 'content.audience', getRouterParam(event, 'kind') ?? '', getRouterParam(event, 'key') ?? '', unique.length ? `Limitó el contenido a ${unique.length} regla(s) de colegio/grado` : 'Abrió el contenido a todos')
  return { ok: true, rules: unique.length }
})
