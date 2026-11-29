/** POST /api/auth/logout */
export default defineEventHandler(async (event) => {
  await revokeCurrentSession(event)
  return { ok: true }
})
