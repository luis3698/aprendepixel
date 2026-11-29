import { and, asc, desc, eq, inArray } from 'drizzle-orm'
import { assessmentAttempts, assessments, classGroupTestAssignments } from '../database/schema'

/** Pruebas asignadas a uno o varios grupos. */
export async function assignedTests(groupIds: number[]) {
  if (!groupIds.length) return []
  return useDb()
    .select({
      groupId: classGroupTestAssignments.groupId,
      assessmentId: assessments.id,
      key: assessments.key,
      title: assessments.title,
      type: assessments.type,
      dueDate: classGroupTestAssignments.dueDate,
      assignedAt: classGroupTestAssignments.createdAt,
    })
    .from(classGroupTestAssignments)
    .innerJoin(assessments, eq(assessments.id, classGroupTestAssignments.assessmentId))
    .where(inArray(classGroupTestAssignments.groupId, groupIds))
    .orderBy(asc(classGroupTestAssignments.createdAt))
}

export type TestResult = { pct: number; submittedAt: Date; late: boolean }

/**
 * Último resultado de cada persona en cada prueba asignada: Map "usuario:prueba" → resultado.
 * Solo cuentan los intentos entregados DESPUÉS de asignar la prueba al grupo.
 * `late` indica que se entregó después de la fecha límite (fin del día en Colombia).
 */
export async function latestTestResults(userIds: number[], tests: { assessmentId: number; dueDate: string | null; assignedAt: Date }[]) {
  const out = new Map<string, TestResult>()
  if (!userIds.length || !tests.length) return out
  const rows = await useDb()
    .select({
      userId: assessmentAttempts.userId,
      assessmentId: assessmentAttempts.assessmentId,
      score: assessmentAttempts.score,
      maxScore: assessmentAttempts.maxScore,
      submittedAt: assessmentAttempts.submittedAt,
    })
    .from(assessmentAttempts)
    .where(
      and(
        inArray(assessmentAttempts.userId, userIds),
        inArray(assessmentAttempts.assessmentId, tests.map((t) => t.assessmentId)),
        eq(assessmentAttempts.status, 'submitted'),
      ),
    )
    .orderBy(desc(assessmentAttempts.submittedAt))
  for (const r of rows) {
    const key = `${r.userId}:${r.assessmentId}`
    if (out.has(key) || !r.submittedAt) continue
    // Si la misma prueba está asignada en varios grupos, vale la asignación más antigua.
    const matching = tests.filter((t) => t.assessmentId === r.assessmentId)
    const assignedAt = Math.min(...matching.map((t) => t.assignedAt.getTime()))
    if (r.submittedAt.getTime() < assignedAt) continue
    const due = matching.find((t) => t.dueDate)?.dueDate ?? null
    out.set(key, {
      pct: r.maxScore ? Math.round((Number(r.score ?? 0) / Number(r.maxScore)) * 100) : 0,
      submittedAt: r.submittedAt,
      late: !!due && colombiaDate(r.submittedAt) > due,
    })
  }
  return out
}
