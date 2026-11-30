import type { H3Event } from 'h3'
import { and, eq, isNull, sql } from 'drizzle-orm'
import { classGroupMembers, classGroups } from '../database/schema'

/**
 * Devuelve el grupo solo si pertenece al docente en sesión.
 * Si no es suyo responde 404 (no 403) para no revelar que el grupo existe.
 */
export async function getOwnedGroup(event: H3Event) {
  const teacher = await requireRole(event, 'teacher')
  const publicId = getRouterParam(event, 'id') ?? ''
  const [g] = await useDb()
    .select()
    .from(classGroups)
    .where(and(eq(classGroups.publicId, publicId), eq(classGroups.teacherUserId, teacher.id), isNull(classGroups.archivedAt)))
  if (!g) throw createError({ statusCode: 404, statusMessage: 'Grupo no encontrado.' })
  return { teacher, group: g }
}

/** Código de grupo único (reintenta ante colisión, muy improbable con 31^8 combinaciones). */
export async function uniqueJoinCode() {
  for (let i = 0; i < 5; i++) {
    const code = generateCode(8)
    const [exists] = await useDb().select({ id: classGroups.id }).from(classGroups).where(eq(classGroups.joinCode, code))
    if (!exists) return code
  }
  throw createError({ statusCode: 500, statusMessage: 'No se pudo generar un código. Intenta de nuevo.' })
}

/** Lecciones completadas por estudiante y curso (consulta agrupada, sin N+1). */
export async function lessonsDoneBy(userIds: number[], courseIds: number[]) {
  const map = new Map<string, number>()
  if (!userIds.length || !courseIds.length) return map
  const [rows] = (await useDb().execute(sql`
    SELECT lp.user_id AS u, m.course_id AS c, COUNT(*) AS n
    FROM lesson_progress lp
    JOIN lessons l ON l.id = lp.lesson_id
    JOIN modules m ON m.id = l.module_id
    WHERE lp.status = 'completed' AND lp.user_id IN (${sql.join(userIds.map((u) => sql`${u}`), sql`, `)})
      AND m.course_id IN (${sql.join(courseIds.map((c) => sql`${c}`), sql`, `)})
    GROUP BY lp.user_id, m.course_id`)) as unknown as [{ u: number; c: number; n: number }[]]
  for (const r of rows) map.set(`${r.u}:${r.c}`, Number(r.n))
  return map
}

/** Avisa por notificación push a los estudiantes del grupo (sin bloquear la respuesta al docente). */
export async function notifyGroupMembers(groupId: number, msg: PushMessage) {
  const members = await useDb().select({ id: classGroupMembers.studentUserId }).from(classGroupMembers).where(eq(classGroupMembers.groupId, groupId))
  notifyInBackground(members.map((m) => m.id), msg)
}
