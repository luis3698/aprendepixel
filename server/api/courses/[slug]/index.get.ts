import { and, asc, desc, eq, inArray } from 'drizzle-orm'
import {
  assessmentAttempts,
  assessments,
  competencies,
  courseCompetencies,
  courseGrades,
  courseObjectives,
  coursePrerequisites,
  courses,
  enrollments,
  glossaryTerms,
  grades,
  lessonProgress,
  lessons,
  modules,
  subjectAreas,
} from '../../../database/schema'

/** GET /api/courses/:slug — detalle del curso con módulos, lecciones y progreso del estudiante. */
export default defineEventHandler(async (event) => {
  const course = await getPublishedCourse(getRouterParam(event, 'slug') ?? '', event)
  const db = useDb()
  const user = await getSessionUser(event)

  const [area] = await db.select().from(subjectAreas).where(eq(subjectAreas.id, course.areaId))
  const [objectives, gradeRows, comps, prereqs, mods, assess] = await Promise.all([
    db.select({ text: courseObjectives.text }).from(courseObjectives).where(eq(courseObjectives.courseId, course.id)).orderBy(asc(courseObjectives.position)),
    db.select({ number: grades.number }).from(courseGrades).innerJoin(grades, eq(grades.id, courseGrades.gradeId)).where(eq(courseGrades.courseId, course.id)).orderBy(asc(grades.number)),
    db.select({ code: competencies.code, name: competencies.name }).from(courseCompetencies).innerJoin(competencies, eq(competencies.id, courseCompetencies.competencyId)).where(eq(courseCompetencies.courseId, course.id)),
    db.select({ slug: courses.slug, title: courses.title }).from(coursePrerequisites).innerJoin(courses, eq(courses.id, coursePrerequisites.prerequisiteCourseId)).where(eq(coursePrerequisites.courseId, course.id)),
    db.select().from(modules).where(eq(modules.courseId, course.id)).orderBy(asc(modules.position)),
    db.select().from(assessments).where(eq(assessments.courseId, course.id)),
  ])
  const lessonRows = mods.length
    ? await db.select().from(lessons).where(inArray(lessons.moduleId, mods.map((m) => m.id))).orderBy(asc(lessons.position))
    : []

  // Progreso
  const completedLessons = new Set<number>()
  const best = new Map<number, { pct: number; passed: boolean }>()
  let enrollment: typeof enrollments.$inferSelect | undefined
  if (user) {
    ;[enrollment] = await db.select().from(enrollments).where(and(eq(enrollments.userId, user.id), eq(enrollments.courseId, course.id)))
    if (lessonRows.length) {
      const lp = await db
        .select({ lessonId: lessonProgress.lessonId })
        .from(lessonProgress)
        .where(and(eq(lessonProgress.userId, user.id), eq(lessonProgress.status, 'completed'), inArray(lessonProgress.lessonId, lessonRows.map((l) => l.id))))
      lp.forEach((r) => completedLessons.add(r.lessonId))
    }
    const graded = assess.filter((a) => a.type !== 'practice').map((a) => a.id)
    if (graded.length) {
      const attempts = await db
        .select()
        .from(assessmentAttempts)
        .where(and(eq(assessmentAttempts.userId, user.id), eq(assessmentAttempts.status, 'submitted'), inArray(assessmentAttempts.assessmentId, graded)))
        .orderBy(desc(assessmentAttempts.score))
      for (const a of attempts) {
        const pct = a.maxScore ? Math.round(((a.score ?? 0) / a.maxScore) * 100) : 0
        const prev = best.get(a.assessmentId)
        if (!prev || pct > prev.pct) best.set(a.assessmentId, { pct, passed: !!a.passed || !!prev?.passed })
      }
    }
  }

  const summary = (a?: typeof assessments.$inferSelect) =>
    a ? { key: a.key, title: a.title, passingScorePct: a.passingScorePct, best: best.get(a.id) ?? null } : null

  const outModules = mods.map((m) => ({
    key: m.key,
    title: m.title,
    summary: m.summary,
    lessons: lessonRows
      .filter((l) => l.moduleId === m.id)
      .map((l) => ({ key: l.key, title: l.title, minutes: l.estimatedMinutes, completed: completedLessons.has(l.id) })),
    quiz: summary(assess.find((a) => a.type === 'module_quiz' && a.moduleId === m.id)),
  }))
  const allLessons = outModules.flatMap((m) => m.lessons)
  const lastLesson = lessonRows.find((l) => l.id === enrollment?.lastLessonId)
  const nextLesson = allLessons.find((l) => !l.completed)

  return {
    slug: course.slug,
    title: course.title,
    summary: course.summary,
    descriptionHtml: renderMd(course.descriptionMd),
    difficulty: course.difficulty,
    estimatedMinutes: course.estimatedMinutes,
    isDemo: course.isDemo,
    author: course.author,
    license: course.license,
    version: course.version,
    reviewedAt: course.reviewedAt,
    area: { code: area!.code, nameKids: area!.nameKids, nameTeen: area!.nameTeen, color: area!.color },
    grades: gradeRows.map((g) => g.number),
    objectives: objectives.map((o) => o.text),
    competencies: comps,
    prerequisites: prereqs,
    glossary: (await db.select({ term: glossaryTerms.term, definitionMd: glossaryTerms.definitionMd }).from(glossaryTerms).where(eq(glossaryTerms.courseId, course.id)).orderBy(asc(glossaryTerms.normalizedTerm))).map(
      (g) => ({ term: g.term, definitionHtml: renderMdInline(g.definitionMd) }),
    ),
    modules: outModules,
    finalExam: summary(assess.find((a) => a.type === 'final_exam')),
    progress: user
      ? {
          enrolled: !!enrollment,
          completed: !!enrollment?.completedAt,
          completedLessons: completedLessons.size,
          totalLessons: allLessons.length,
          pct: allLessons.length ? Math.round((completedLessons.size / allLessons.length) * 100) : 0,
          continueLessonKey: nextLesson?.key ?? lastLesson?.key ?? allLessons[0]?.key ?? null,
        }
      : null,
  }
})
