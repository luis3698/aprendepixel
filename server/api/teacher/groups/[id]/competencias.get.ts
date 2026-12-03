import { asc, eq } from 'drizzle-orm'
import { classGroupMembers, profiles, users } from '../../../../database/schema'
import { competenciaMasDebil, nivelDominio, sumarDominio } from '../../../../../shared/utils/mastery'

/**
 * GET /api/teacher/groups/:id/competencias — mapa de calor del grupo: dominio de cada estudiante en cada competencia.
 * Solo alias del estudiante: nunca correo ni otros datos personales.
 */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const db = useDb()
  const members = await db
    .select({ userId: users.id, publicId: users.publicId, alias: profiles.alias })
    .from(classGroupMembers)
    .innerJoin(users, eq(users.id, classGroupMembers.studentUserId))
    .innerJoin(profiles, eq(profiles.userId, users.id))
    .where(eq(classGroupMembers.groupId, group.id))
    .orderBy(asc(profiles.alias))

  const competencias = await listaCompetencias()
  const dominio = await dominioPorCompetencia(members.map((m) => m.userId))

  const estudiantes = members.map((m) => {
    const d = dominio.get(m.userId) ?? {}
    return {
      id: m.publicId,
      alias: m.alias,
      celdas: Object.fromEntries(competencias.map((c) => [c.code, { ...nivelDominio(d[c.code]), total: d[c.code]?.total ?? 0 }])),
      masDebil: competenciaMasDebil(d),
    }
  })
  const grupo = Object.fromEntries(
    competencias.map((c) => {
      const s = sumarDominio(members.map((m) => dominio.get(m.userId)?.[c.code]))
      return [c.code, { ...nivelDominio(s), total: s.total }]
    }),
  )
  return { competencias, estudiantes, grupo }
})
