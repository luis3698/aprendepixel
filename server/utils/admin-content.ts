import { createHash } from 'node:crypto'
import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { adminContent, assessments, competencies, courses, learningPaths } from '../database/schema'
import { courseSchema, standaloneTestSchema } from '../content/schema'
import { importCourse, importPath, importStandaloneTest, setPrerequisites } from '../content/importer'

/**
 * Guardado de contenido desde el sitio de administración: valida con los MISMOS esquemas de los archivos
 * de content/, guarda el JSON (admin_content) y lo importa con el mismo importador.
 */

/** 400 con la lista de problemas encontrados (máximo 12) para mostrarla en el editor. */
function invalid(issues: { path: PropertyKey[]; message: string }[]): never {
  throw createError({
    statusCode: 400,
    statusMessage: 'Revisa el contenido: hay datos incompletos o inválidos.',
    data: { issues: issues.slice(0, 12).map((i) => `${i.path.join(' › ') || 'general'}: ${i.message}`) },
  })
}

async function competencyIds() {
  const rows = await useDb().select({ id: competencies.id, code: competencies.code }).from(competencies)
  return new Map(rows.map((c) => [c.code, c.id]))
}

async function remember(kind: 'course' | 'test' | 'path', key: string, data: unknown, userId: number) {
  await useDb()
    .insert(adminContent)
    .values({ kind, key, data, updatedByUserId: userId })
    .onDuplicateKeyUpdate({ set: { data, updatedByUserId: userId } })
}

/** Cursos: cada lección trae su texto en `content` (en los archivos va en un .md aparte). */
export async function saveCourse(raw: unknown, userId: number, mode: { create: boolean; slug?: string }) {
  const body = (raw ?? {}) as { slug?: string; modules?: { lessons?: { key?: string; content?: unknown }[] }[] }
  const lessonMd = new Map<string, string>()
  const missing: { path: PropertyKey[]; message: string }[] = []
  body.modules?.forEach((m, mi) =>
    m.lessons?.forEach((l, li) => {
      const text = typeof l.content === 'string' ? l.content.trim() : ''
      if (!text) missing.push({ path: ['modules', mi, 'lessons', li, 'content'], message: 'la lección necesita texto' })
      if (l.key) lessonMd.set(l.key, text)
    }),
  )
  const parsed = courseSchema.safeParse(raw)
  if (!parsed.success) invalid([...missing, ...parsed.error.issues])
  if (missing.length) invalid(missing)
  const course = parsed.data
  if (!mode.create && course.slug !== mode.slug) invalid([{ path: ['slug'], message: 'el identificador (slug) de un curso existente no se puede cambiar' }])

  const db = useDb()
  const [existing] = await db.select({ id: courses.id }).from(courses).where(eq(courses.slug, course.slug))
  if (mode.create && existing) throw createError({ statusCode: 409, statusMessage: 'Ya existe un curso con ese identificador (slug).' })
  if (!mode.create && !existing) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado.' })
  // Los cursos nuevos siempre empiezan en borrador: se publican con el flujo de revisión.
  if (mode.create) course.status = 'draft'

  const hash = createHash('sha256').update(JSON.stringify(raw)).digest('hex')
  try {
    const courseId = await importCourse(db, course, lessonMd, hash, await competencyIds(), { from: 'panel', actorUserId: userId })
    await setPrerequisites(db, courseId, course.prerequisites.filter((p) => p !== course.slug))
  } catch (e) {
    throw createError({ statusCode: 400, statusMessage: e instanceof Error ? e.message.split('\n')[0]! : 'No se pudo guardar el curso.' })
  }
  await remember('course', course.slug, raw, userId)
  return { slug: course.slug }
}

/** Pruebas independientes (diagnóstico o simulacro). Las nuevas empiezan sin publicar. */
export async function saveTest(raw: unknown, userId: number, mode: { create: boolean; key?: string }) {
  const parsed = standaloneTestSchema.safeParse(raw)
  if (!parsed.success) invalid(parsed.error.issues)
  const t = parsed.data
  if (!mode.create && t.key !== mode.key) invalid([{ path: ['key'], message: 'la clave de una prueba existente no se puede cambiar' }])
  const db = useDb()
  const [existing] = await db.select({ id: assessments.id }).from(assessments).where(and(isNull(assessments.courseId), eq(assessments.key, t.key)))
  if (mode.create && existing) throw createError({ statusCode: 409, statusMessage: 'Ya existe una prueba con esa clave.' })
  if (!mode.create && !existing) throw createError({ statusCode: 404, statusMessage: 'Prueba no encontrada.' })
  let id: number
  try {
    id = await importStandaloneTest(db, t, await competencyIds())
  } catch (e) {
    throw createError({ statusCode: 400, statusMessage: e instanceof Error ? e.message.split('\n')[0]! : 'No se pudo guardar la prueba.' })
  }
  if (mode.create) await db.update(assessments).set({ isPublished: false }).where(eq(assessments.id, id))
  await remember('test', t.key, raw, userId)
  return { key: t.key }
}

export const pathSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{3,120}$/, 'usa minúsculas, números y guiones (3 a 120)'),
  title: z.string().trim().min(3).max(160),
  summary: z.string().trim().min(10).max(300),
  description: z.string().trim().min(1),
  courses: z.array(z.string()).min(1, 'agrega al menos un curso').max(30),
})

/** Rutas de aprendizaje. Las nuevas empiezan en borrador. */
export async function savePath(raw: unknown, userId: number, mode: { create: boolean; slug?: string }) {
  const parsed = pathSchema.safeParse(raw)
  if (!parsed.success) invalid(parsed.error.issues)
  const p = parsed.data
  if (!mode.create && p.slug !== mode.slug) invalid([{ path: ['slug'], message: 'el identificador de una ruta existente no se puede cambiar' }])
  const db = useDb()
  const [existing] = await db.select({ id: learningPaths.id }).from(learningPaths).where(eq(learningPaths.slug, p.slug))
  if (mode.create && existing) throw createError({ statusCode: 409, statusMessage: 'Ya existe una ruta con ese identificador.' })
  if (!mode.create && !existing) throw createError({ statusCode: 404, statusMessage: 'Ruta no encontrada.' })
  try {
    await importPath(db, p, mode.create ? { status: 'draft' } : {})
  } catch (e) {
    throw createError({ statusCode: 400, statusMessage: e instanceof Error ? e.message : 'No se pudo guardar la ruta.' })
  }
  await remember('path', p.slug, raw, userId)
  return { slug: p.slug }
}
