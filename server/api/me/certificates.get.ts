/** GET /api/me/certificates — certificados de los cursos completados (los emite si faltan). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  return { certificates: await listCertificates(user.id) }
})
