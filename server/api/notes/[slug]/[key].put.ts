import { and, eq } from 'drizzle-orm'
import { lessonNotes } from '../../../database/schema'

/** PUT /api/notes/:slug/:key — guarda el apunte (si queda vacío, se borra). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { lesson } = await findLesson(event, getRouterParam(event, 'slug') ?? '', getRouterParam(event, 'key') ?? '')
  const data = await readValidated(event, noteSchema)
  const db = useDb()
  if (!data.body.trim() && !data.highlights.length) {
    await db.delete(lessonNotes).where(and(eq(lessonNotes.userId, user.id), eq(lessonNotes.lessonId, lesson.id)))
    return { ok: true }
  }
  const highlights = [...new Set(data.highlights)]
  await db
    .insert(lessonNotes)
    .values({ userId: user.id, lessonId: lesson.id, body: data.body, highlights })
    .onDuplicateKeyUpdate({ set: { body: data.body, highlights } })
  return { ok: true }
})
