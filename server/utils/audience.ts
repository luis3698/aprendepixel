import type { H3Event } from 'h3'
import { and, eq, isNotNull, isNull, sql, type AnyColumn, type SQL } from 'drizzle-orm'
import { accountPackages, classGroupMembers, classGroups, profiles } from '../database/schema'

/**
 * Contenido personalizado para colegios y grados (tabla content_audiences).
 * Regla: un curso, ruta o prueba SIN público definido lo ve todo el mundo; CON público, solo quien
 * coincide con alguna fila (colegio y/o grado; NULL = cualquiera). Editores y administradores ven todo.
 *
 * El COLEGIO no se toma del perfil (lo elige cada persona): se confirma por pertenencia a un grupo.
 * - Estudiante: colegios de los grupos activos a los que se unió con el código de su docente.
 * - Docente: colegios de sus propios grupos activos.
 * - Cualquiera: el colegio de su paquete de cuentas (lo fija el administrador).
 */
export type Viewer = {
  /** Editores y administradores: sin restricción. */
  privileged: boolean
  /** Colegios confirmados por pertenencia a grupos (vacío = ninguno). */
  schoolIds: number[]
  gradeId: number | null
  /** Docentes y acudientes no tienen grado: coinciden con cualquier grado de su colegio. */
  anyGrade: boolean
}

const ANONYMOUS: Viewer = { privileged: false, schoolIds: [], gradeId: null, anyGrade: false }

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
  const db = useDb()
  const roles = await getUserRoles(userId)
  const [p] = await db
    .select({ gradeId: profiles.gradeId, packageSchoolId: accountPackages.schoolId })
    .from(profiles)
    .leftJoin(accountPackages, eq(accountPackages.id, profiles.packageId))
    .where(eq(profiles.userId, userId))
  const [asStudent, asTeacher] = await Promise.all([
    db
      .selectDistinct({ schoolId: classGroups.schoolId })
      .from(classGroupMembers)
      .innerJoin(classGroups, eq(classGroups.id, classGroupMembers.groupId))
      .where(and(eq(classGroupMembers.studentUserId, userId), isNull(classGroups.archivedAt), isNotNull(classGroups.schoolId))),
    db
      .selectDistinct({ schoolId: classGroups.schoolId })
      .from(classGroups)
      .where(and(eq(classGroups.teacherUserId, userId), isNull(classGroups.archivedAt), isNotNull(classGroups.schoolId))),
  ])
  return {
    privileged: roles.includes('admin') || roles.includes('editor'),
    schoolIds: [...new Set([...asStudent, ...asTeacher].map((r) => r.schoolId!).concat(p?.packageSchoolId ? [p.packageSchoolId] : []))],
    gradeId: p?.gradeId ?? null,
    anyGrade: !roles.includes('student'),
  }
}

type Target = 'course_id' | 'path_id' | 'assessment_id'

/** Condición SQL: el contenido (columna de id) es visible para esta persona. */
export function visibleTo(target: Target, idColumn: AnyColumn, v: Viewer): SQL {
  if (v.privileged) return sql`TRUE`
  const col = sql.raw(`ca.${target}`)
  const schoolMatch = v.schoolIds.length
    ? sql`(ca.school_id IS NULL OR ca.school_id IN (${sql.join(v.schoolIds.map((id) => sql`${id}`), sql`, `)}))`
    : sql`ca.school_id IS NULL`
  const gradeMatch = v.anyGrade ? sql`TRUE` : sql`(ca.grade_id IS NULL OR ca.grade_id = ${v.gradeId})`
  return sql`(NOT EXISTS (SELECT 1 FROM content_audiences ca WHERE ${col} = ${idColumn})
    OR EXISTS (SELECT 1 FROM content_audiences ca WHERE ${col} = ${idColumn}
      AND ${schoolMatch} AND ${gradeMatch}))`
}
