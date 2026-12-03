import { sql } from 'drizzle-orm'
import { char, check, date, datetime, index, mysqlEnum, mysqlTable, primaryKey, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { courses, lessons } from './catalog'
import { assessments } from './assessment'
import { users } from './identity'
import { grades } from './reference'
import { schools } from './profile'

/**
 * Dominio: acompañamiento (docentes y acudientes).
 * Principio: el estudiante controla quién ve su progreso. Un docente solo ve a quien se unió a su grupo
 * con el código de clase; un acudiente solo a quien le entregó un código personal de un solo uso.
 */

const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })

export const classGroups = mysqlTable(
  'class_groups',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    teacherUserId: fk('teacher_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 80 }).notNull(),
    /** Código para unirse (se comparte en clase). */
    joinCode: char('join_code', { length: 8 }).notNull(),
    schoolId: fk('school_id').references(() => schools.id, { onDelete: 'set null' }),
    gradeId: fk('grade_id').references(() => grades.id, { onDelete: 'set null' }),
    archivedAt: dt('archived_at'),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_class_groups_public_id').on(t.publicId),
    uniqueIndex('uq_class_groups_join_code').on(t.joinCode),
    index('idx_class_groups_teacher').on(t.teacherUserId, t.archivedAt),
  ],
)

export const classGroupMembers = mysqlTable(
  'class_group_members',
  {
    groupId: fk('group_id').notNull().references(() => classGroups.id, { onDelete: 'cascade' }),
    studentUserId: fk('student_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    joinedAt: dt('joined_at').notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ name: 'pk_class_group_members', columns: [t.groupId, t.studentUserId] }), index('idx_class_group_members_student').on(t.studentUserId)],
)

export const classGroupAssignments = mysqlTable(
  'class_group_assignments',
  {
    id: id(),
    groupId: fk('group_id').notNull().references(() => classGroups.id, { onDelete: 'cascade' }),
    courseId: fk('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
    dueDate: date('due_date', { mode: 'string' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_class_group_assignments_group_course').on(t.groupId, t.courseId)],
)

/**
 * Refuerzos personalizados: el docente asigna a cada estudiante una lección que trabaja su competencia más débil.
 * Se completa cuando el estudiante termina la lección (lesson_progress).
 */
export const classGroupReinforcements = mysqlTable(
  'class_group_reinforcements',
  {
    id: id(),
    groupId: fk('group_id').notNull().references(() => classGroups.id, { onDelete: 'cascade' }),
    studentUserId: fk('student_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    lessonId: fk('lesson_id').notNull().references(() => lessons.id, { onDelete: 'cascade' }),
    competencyCode: varchar('competency_code', { length: 60 }).notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_class_group_reinforcements').on(t.groupId, t.studentUserId, t.lessonId),
    index('idx_class_group_reinforcements_student').on(t.studentUserId),
  ],
)

/**
 * Alertas tempranas (inactividad, racha perdida, baja de desempeño). Las crea la tarea diaria alerts:daily;
 * las ven el docente del grupo y el acudiente vinculado. Como máximo una por tipo y estudiante cada 7 días.
 */
export const studentAlerts = mysqlTable(
  'student_alerts',
  {
    id: id(),
    studentUserId: fk('student_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    kind: mysqlEnum('kind', ['inactividad', 'racha', 'desempeno']).notNull(),
    message: varchar('message', { length: 255 }).notNull(),
    ...timestamps,
  },
  (t) => [index('idx_student_alerts_student').on(t.studentUserId, t.kind, t.createdAt), index('idx_student_alerts_created').on(t.createdAt)],
)

/** Códigos que genera el estudiante para vincular a su acudiente (un solo uso, vencen; se guarda el hash). */
export const guardianLinkCodes = mysqlTable(
  'guardian_link_codes',
  {
    id: id(),
    studentUserId: fk('student_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    codeHash: char('code_hash', { length: 64 }).notNull(),
    /** Código visible para el estudiante, CIFRADO (AES-256-GCM, clave en .env). Los códigos antiguos de 48 h no lo guardan. */
    code: varchar('code', { length: 120 }),
    /** Vacío = no vence (código permanente). */
    expiresAt: dt('expires_at'),
    usedAt: dt('used_at'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_guardian_link_codes_hash').on(t.codeHash), index('idx_guardian_link_codes_student').on(t.studentUserId)],
)

export const guardianLinks = mysqlTable(
  'guardian_links',
  {
    id: id(),
    guardianUserId: fk('guardian_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    studentUserId: fk('student_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    status: mysqlEnum('status', ['active', 'revoked']).notNull().default('active'),
    linkedAt: dt('linked_at').notNull(),
    revokedAt: dt('revoked_at'),
    revokedByUserId: fk('revoked_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_guardian_links_pair').on(t.guardianUserId, t.studentUserId),
    index('idx_guardian_links_student').on(t.studentUserId, t.status),
    check('chk_guardian_links_not_self', sql`${t.guardianUserId} <> ${t.studentUserId}`),
  ],
)

/** Simulacros y diagnósticos asignados a un grupo (fecha límite opcional). */
export const classGroupTestAssignments = mysqlTable(
  'class_group_test_assignments',
  {
    id: id(),
    groupId: fk('group_id').notNull().references(() => classGroups.id, { onDelete: 'cascade' }),
    assessmentId: fk('assessment_id').notNull().references(() => assessments.id, { onDelete: 'cascade' }),
    dueDate: date('due_date', { mode: 'string' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_class_group_test_assignments_group_test').on(t.groupId, t.assessmentId)],
)
