/**
 * POST /api/guardian/codes — el ESTUDIANTE crea (o cambia) su código para acudientes.
 * El código es permanente: no vence y sirve para varios acudientes, hasta que el estudiante lo cambie.
 * Cambiarlo anula el anterior (los acudientes ya vinculados siguen vinculados).
 */
export default defineEventHandler(async (event) => {
  const student = await requireRole(event, 'student')
  return { code: await issueGuardianCode(useDb(), student.id) }
})
