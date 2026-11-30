import { and, eq } from 'drizzle-orm'
import { lessonNotes } from '../../../database/schema'

/** GET /api/notes/:slug/:key — apunte y frases resaltadas de la persona en esa lección. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { lesson } = await findLesson(event, getRouterParam(event, 'slug') ?? '', getRouterParam(event, 'key') ?? '')
  const [n] = await useDb().select().from(lessonNotes).where(and(eq(lessonNotes.userId, user.id), eq(lessonNotes.lessonId, lesson.id)))
  return { body: n?.body ?? '', highlights: (n?.highlights as string[] | undefined) ?? [], updatedAt: n?.updatedAt ?? null }
})
