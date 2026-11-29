/** GET /api/me/avatars — catálogo de avatares con lo que la persona tiene desbloqueado. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const list = await avatarsForUser(user.id)
  return { avatars: list.map(({ id: _id, ...a }) => a) }
})
