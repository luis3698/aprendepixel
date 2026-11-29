/**
 * Flujo editorial de los cursos: borrador → revisión → publicado (y archivado).
 * Solo los cursos publicados son visibles para estudiantes y docentes.
 */
export type CourseStatus = 'draft' | 'review' | 'published' | 'archived'

export const COURSE_STATUS_LABELS: Record<CourseStatus, string> = {
  draft: 'Borrador',
  review: 'En revisión',
  published: 'Publicado',
  archived: 'Archivado',
}

export type CourseAction = 'submit' | 'approve' | 'request_changes' | 'unpublish' | 'archive' | 'reopen'

type Transition = {
  from: CourseStatus[]
  to: CourseStatus
  label: string
  /** Exige una nota (motivo) que queda en el historial. */
  needsNote: boolean
  /** Exige que pasen las revisiones automáticas (sin errores). */
  needsChecks: boolean
  /** Saca el curso de la vista de estudiantes. */
  hides: boolean
}

export const COURSE_TRANSITIONS: Record<CourseAction, Transition> = {
  submit: { from: ['draft'], to: 'review', label: 'Enviar a revisión', needsNote: false, needsChecks: true, hides: false },
  approve: { from: ['review'], to: 'published', label: 'Aprobar y publicar', needsNote: false, needsChecks: true, hides: false },
  request_changes: { from: ['review'], to: 'draft', label: 'Pedir cambios', needsNote: true, needsChecks: false, hides: false },
  unpublish: { from: ['published'], to: 'draft', label: 'Despublicar para corregir', needsNote: true, needsChecks: false, hides: true },
  archive: { from: ['draft', 'published'], to: 'archived', label: 'Archivar', needsNote: true, needsChecks: false, hides: true },
  reopen: { from: ['archived'], to: 'draft', label: 'Reabrir como borrador', needsNote: false, needsChecks: false, hides: false },
}

/** Acciones disponibles desde un estado. */
export function actionsFor(status: CourseStatus): CourseAction[] {
  return (Object.keys(COURSE_TRANSITIONS) as CourseAction[]).filter((a) => COURSE_TRANSITIONS[a].from.includes(status))
}

/**
 * Regla de los «cuatro ojos»: quien envió el curso a revisión no puede aprobarlo él mismo,
 * salvo un administrador. Devuelve el motivo si no puede, o null si puede.
 */
export function approvalBlocker(actorUserId: number, submitterUserId: number | null, isAdmin: boolean): string | null {
  if (isAdmin) return null
  if (submitterUserId !== null && submitterUserId === actorUserId) return 'Otra persona del equipo editorial debe aprobar un curso que tú enviaste a revisión.'
  return null
}

export type CourseCheck = { level: 'error' | 'warning'; message: string }

/** ¿Las revisiones automáticas permiten avanzar? (las advertencias no bloquean). */
export const checksPass = (checks: CourseCheck[]) => !checks.some((c) => c.level === 'error')
