import { asc, eq } from 'drizzle-orm'
import { classGroupMembers, classGroupReinforcements, grades, profiles, users } from '../../../../database/schema'
import { competenciaMasDebil } from '../../../../../shared/utils/mastery'

/**
 * POST /api/teacher/groups/:id/refuerzos — asignación inteligente: a cada estudiante le asigna una lección que trabaja
 * su competencia más débil (del grado más cercano al suyo y que aún no haya completado) y le avisa por push.
 * Los estudiantes sin datos suficientes se omiten. Repetirla no duplica refuerzos ya asignados.
 */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const db = useDb()
  const [gGrupo] = group.gradeId ? await db.select({ n: grades.number }).from(grades).where(eq(grades.id, group.gradeId)) : []
  const members = await db
    .select({ userId: users.id, alias: profiles.alias, gradeNumber: grades.number })
    .from(classGroupMembers)
    .innerJoin(users, eq(users.id, classGroupMembers.studentUserId))
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(grades, eq(grades.id, profiles.gradeId))
    .where(eq(classGroupMembers.groupId, group.id))
    .orderBy(asc(profiles.alias))
  const dominio = await dominioPorCompetencia(members.map((m) => m.userId))
  const nombres = new Map((await listaCompetencias()).map((c) => [c.code, c.name]))

  const resultado: { alias: string; competencia: string | null; leccion: string | null; motivo?: string }[] = []
  for (const m of members) {
    const code = competenciaMasDebil(dominio.get(m.userId) ?? {})
    if (!code) {
      resultado.push({ alias: m.alias, competencia: null, leccion: null, motivo: 'Aún no tiene suficientes respuestas.' })
      continue
    }
    const l = await leccionParaCompetencia(code, m.userId, m.gradeNumber ?? gGrupo?.n ?? null)
    if (!l) {
      resultado.push({ alias: m.alias, competencia: nombres.get(code) ?? code, leccion: null, motivo: 'No hay lecciones publicadas para esa competencia.' })
      continue
    }
    await db
      .insert(classGroupReinforcements)
      .values({ groupId: group.id, studentUserId: m.userId, lessonId: l.lessonId, competencyCode: code })
      .onDuplicateKeyUpdate({ set: { competencyCode: code } })
    notifyInBackground([m.userId], {
      title: '💪 Tu docente te asignó un refuerzo',
      body: `Practica «${l.lessonTitle}» para mejorar en: ${nombres.get(code) ?? code}.`,
      link: `/cursos/${l.courseSlug}/leccion/${l.lessonKey}`,
    })
    resultado.push({ alias: m.alias, competencia: nombres.get(code) ?? code, leccion: `${l.lessonTitle} (${l.courseTitle})` })
  }
  await audit(event, 'group.reinforcements', 'class_group', group.publicId, `Asignó refuerzos personalizados a ${resultado.filter((r) => r.leccion).length} estudiante(s) del grupo «${group.name}»`)
  return { resultado }
})
