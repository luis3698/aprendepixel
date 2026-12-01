/** GET /api/admin/settings/chat — estado del chat educativo. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  return getChatSettings(true)
})
