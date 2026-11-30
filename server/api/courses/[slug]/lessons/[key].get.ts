import { and, asc, eq, inArray } from 'drizzle-orm'
import { assessments, glossaryTerms, lessonProgress, lessons, modules } from '../../../../database/schema'

/** GET /api/courses/:slug/lessons/:key — contenido de la lección + práctica (sin respuestas). Requiere cuenta activa. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const key = getRouterParam(event, 'key') ?? ''
  const db = useDb()

  const mods = await db.select().from(modules).where(eq(modules.courseId, course.id)).orderBy(asc(modules.position))
  const all = mods.length
    ? await db.select().from(lessons).where(inArray(lessons.moduleId, mods.map((m) => m.id))).orderBy(asc(lessons.position))
    : []
  // Orden global: por módulo y luego por posición.
  const ordered = mods.flatMap((m) => all.filter((l) => l.moduleId === m.id))
  const idx = ordered.findIndex((l) => l.key === key)
  if (idx === -1) throw createError({ statusCode: 404, statusMessage: 'Lección no encontrada.' })
  const lesson = ordered[idx]!
  const mod = mods.find((m) => m.id === lesson.moduleId)!

  await touchEnrollment(user.id, course.id, lesson.id)
  await db
    .insert(lessonProgress)
    .values({ userId: user.id, lessonId: lesson.id, status: 'in_progress', startedAt: new Date() })
    .onDuplicateKeyUpdate({ set: { userId: user.id } })
  const [progress] = await db.select().from(lessonProgress).where(and(eq(lessonProgress.userId, user.id), eq(lessonProgress.lessonId, lesson.id)))

  const [practice] = await db.select().from(assessments).where(and(eq(assessments.lessonId, lesson.id), eq(assessments.type, 'practice')))
  const isLastOfModule = all.filter((l) => l.moduleId === mod.id).at(-1)?.id === lesson.id
  const [quiz] = isLastOfModule ? await db.select({ key: assessments.key }).from(assessments).where(and(eq(assessments.moduleId, mod.id), eq(assessments.type, 'module_quiz'))) : []

  const terms = await db.select({ term: glossaryTerms.term, definitionMd: glossaryTerms.definitionMd }).from(glossaryTerms).where(eq(glossaryTerms.courseId, course.id))

  return {
    course: { slug: course.slug, title: course.title },
    glossary: findTermsInText(lesson.contentMd, terms).map((g) => ({ term: g.term, definitionHtml: renderMdInline(g.definitionMd) })),
    module: { key: mod.key, title: mod.title, position: mod.position },
    key: lesson.key,
    title: lesson.title,
    minutes: lesson.estimatedMinutes,
    contentHtml: renderMd(lesson.contentMd),
    completed: progress?.status === 'completed',
    position: { index: idx + 1, total: ordered.length },
    prev: ordered[idx - 1]?.key ?? null,
    next: ordered[idx + 1]?.key ?? null,
    moduleQuizKey: quiz?.key ?? null,
    practice: practice ? { key: practice.key, questions: await getPublicQuestions(practice.id) } : null,
  }
})
