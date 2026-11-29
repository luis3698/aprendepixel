/**
 * GET /api/teacher/groups/:id — detalle del grupo con el avance de cada estudiante en los cursos asignados.
 * Solo alias y avatar del estudiante: nunca correo ni otros datos personales.
 */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  return buildGroupReport(group)
})
