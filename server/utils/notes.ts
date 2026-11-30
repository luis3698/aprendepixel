import type { H3Event } from 'h3'
import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { lessons, modules } from '../database/schema'

/** Límites del cuaderno de apuntes. */
export const noteSchema = z.object({
  body: z.string().max(5000, 'El apunte puede tener hasta 5000 caracteres.'),
  highlights: z.array(z.string().trim().min(1).max(300)).max(50, 'Puedes guardar hasta 50 frases resaltadas por lección.'),
})

/** Busca la lección de un curso visible para la persona (404 si no existe o no puede verla). */
export async function findLesson(event: H3Event, slug: string, key: string) {
  const course = await getPublishedCourse(slug, event)
  const [l] = await useDb()
    .select({ id: lessons.id, title: lessons.title })
    .from(lessons)
    .innerJoin(modules, eq(modules.id, lessons.moduleId))
    .where(and(eq(modules.courseId, course.id), eq(lessons.key, key)))
  if (!l) throw createError({ statusCode: 404, message: 'Lección no encontrada.' })
  return { course, lesson: l }
}
