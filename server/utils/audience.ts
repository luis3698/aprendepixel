import type { H3Event } from 'h3'
import { eq, sql, type AnyColumn, type SQL } from 'drizzle-orm'
import { profiles } from '../database/schema'

/**
 * Contenido personalizado para colegios y grados (tabla content_audiences).
 * Regla: un curso, ruta o prueba SIN público definido lo ve todo el mundo; CON público, solo quien
 * coincide con alguna fila (colegio y/o grado; NULL = cualquiera). Editores y administradores ven todo.
 */
export type Viewer = {
  /** Editores y administradores: sin restricción. */
  privileged: boolean
  schoolId: number | null
  gradeId: number | null
  /** Docentes y acudientes no tienen grado: coinciden con cualquier grado de su colegio. */
  anyGrade: boolean
}

const ANONYMOUS: Viewer = { privileged: false, schoolId: null, gradeId: null, anyGrade: false }

/** Quién está viendo (se calcula una vez por petición). */
export async function viewerFor(event: H3Event): Promise<Viewer> {
  if (event.context.viewer) return event.context.viewer as Viewer
  const user = await getSessionUser(event)
  const viewer = user ? await viewerForUser(user.id) : ANONYMOUS
  event.context.viewer = viewer
  return viewer
}

/** Lo mismo, a partir de la cuenta (para cálculos fuera de una petición, p. ej. recomendaciones). */
export async function viewerForUser(userId: number): Promise<Viewer> {
  const roles = await getUserRoles(userId)
  const [p] = await useDb().select({ schoolId: profiles.schoolId, gradeId: profiles.gradeId }).from(profiles).where(eq(profiles.userId, userId))
  return {
    privileged: roles.includes('admin') || roles.includes('editor'),
    schoolId: p?.schoolId ?? null,
    gradeId: p?.gradeId ?? null,
    anyGrade: !roles.includes('student'),
  }
}

type Target = 'course_id' | 'path_id' | 'assessment_id'

/** Condición SQL: el contenido (columna de id) es visible para esta persona. */
export function visibleTo(target: Target, idColumn: AnyColumn, v: Viewer): SQL {
  if (v.privileged) return sql`TRUE`
  const col = sql.raw(`ca.${target}`)
  const gradeMatch = v.anyGrade ? sql`TRUE` : sql`(ca.grade_id IS NULL OR ca.grade_id = ${v.gradeId})`
  return sql`(NOT EXISTS (SELECT 1 FROM content_audiences ca WHERE ${col} = ${idColumn})
    OR EXISTS (SELECT 1 FROM content_audiences ca WHERE ${col} = ${idColumn}
      AND (ca.school_id IS NULL OR ca.school_id = ${v.schoolId}) AND ${gradeMatch}))`
}
