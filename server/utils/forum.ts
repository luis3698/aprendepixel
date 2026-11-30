import type { H3Event } from 'h3'
import { and, eq, gt, sql } from 'drizzle-orm'
import { courses, forumPosts, forumThreads } from '../database/schema'

/** Roles que moderan el foro y cuyas respuestas se marcan como «del equipo». */
const STAFF = ['teacher', 'editor', 'admin'] as const
/** Pueden ocultar o mostrar mensajes de otras personas. */
const MODERATORS = ['editor', 'admin'] as const

export async function forumViewer(event: H3Event) {
  const user = await requireUser(event)
  const roles = await getUserRoles(user.id)
  return { user, isStaff: roles.some((r) => (STAFF as readonly string[]).includes(r)), isModerator: roles.some((r) => (MODERATORS as readonly string[]).includes(r)) }
}

/** Rechaza el texto si tiene groserías o datos personales. */
export function assertClean(...texts: string[]) {
  for (const t of texts) {
    const r = moderateText(t)
    if (!r.ok) throw createError({ statusCode: 400, message: r.message })
  }
}

/** Límite de publicaciones por hora para evitar spam (5 preguntas y 30 respuestas). */
export async function assertForumRate(userId: number, kind: 'thread' | 'post') {
  const since = new Date(Date.now() - 60 * 60 * 1000)
  const table = kind === 'thread' ? forumThreads : forumPosts
  const [r] = await useDb()
    .select({ n: sql<number>`COUNT(*)` })
    .from(table)
    .where(and(eq(table.userId, userId), gt(table.createdAt, since)))
  const max = kind === 'thread' ? 5 : 30
  if (Number(r?.n ?? 0) >= max) throw createError({ statusCode: 429, message: 'Escribiste muchos mensajes seguidos. Espera un rato antes de publicar otro.' })
}

/** Hilo por id público, con el curso (y comprobando que la persona puede ver el curso). */
export async function getThread(event: H3Event, publicId: string) {
  const [t] = await useDb().select().from(forumThreads).where(eq(forumThreads.publicId, publicId))
  if (!t) throw createError({ statusCode: 404, message: 'Pregunta no encontrada.' })
  const [c] = await useDb().select({ slug: courses.slug }).from(courses).where(eq(courses.id, t.courseId))
  const course = await getPublishedCourse(c?.slug ?? '', event)
  return { thread: t, course }
}

/** Mensajes reportados por 3 personas distintas se ocultan solos hasta que alguien del equipo los revise. */
export const AUTO_HIDE_REPORTS = 3
