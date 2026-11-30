import { and, eq, isNull } from 'drizzle-orm'
import { assessments, contentAudiences, courses, learningPaths } from '../database/schema'

export type ContentTarget = { column: 'courseId' | 'pathId' | 'assessmentId'; id: number }

/** Columna e id interno de un contenido a partir de su tipo y clave pública. */
export async function contentTarget(kind: string, key: string): Promise<ContentTarget | null> {
  const db = useDb()
  if (kind === 'courses' || kind === 'course') {
    const [r] = await db.select({ id: courses.id }).from(courses).where(eq(courses.slug, key))
    return r ? { column: 'courseId', id: r.id } : null
  }
  if (kind === 'tests' || kind === 'test') {
    const [r] = await db.select({ id: assessments.id }).from(assessments).where(and(isNull(assessments.courseId), eq(assessments.key, key)))
    return r ? { column: 'assessmentId', id: r.id } : null
  }
  if (kind === 'paths' || kind === 'path') {
    const [r] = await db.select({ id: learningPaths.id }).from(learningPaths).where(eq(learningPaths.slug, key))
    return r ? { column: 'pathId', id: r.id } : null
  }
  return null
}

/** Reemplaza el público de un contenido (lista vacía = visible para todos). */
export async function replaceAudience(target: ContentTarget, rules: { schoolId: number | null; gradeId: number | null }[]) {
  await useDb().transaction(async (tx) => {
    await tx.delete(contentAudiences).where(eq(contentAudiences[target.column], target.id))
    if (rules.length) {
      await tx.insert(contentAudiences).values(rules.map((r) => ({ [target.column]: target.id, schoolId: r.schoolId, gradeId: r.gradeId })))
    }
  })
}
