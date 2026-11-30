import { ulid } from 'ulid'
import { z } from 'zod'
import { forumThreads } from '../../../database/schema'

/** POST /api/forum/:slug — publica una pregunta en el foro del curso. */
export default defineEventHandler(async (event) => {
  const { user } = await forumViewer(event)
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const data = await readValidated(
    event,
    z.object({
      title: z.string().trim().min(8, 'El título debe tener al menos 8 caracteres.').max(140),
      body: z.string().trim().min(15, 'Explica tu duda con un poco más de detalle (mínimo 15 caracteres).').max(3000),
    }),
  )
  assertClean(data.title, data.body)
  await assertForumRate(user.id, 'thread')
  const publicId = ulid()
  await useDb().insert(forumThreads).values({ publicId, courseId: course.id, userId: user.id, title: data.title, body: data.body, lastActivityAt: new Date() })
  return { id: publicId }
})
