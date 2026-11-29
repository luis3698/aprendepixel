/** POST /api/auth/resend-verification — reenvía el enlace a la cuenta en sesión (pendiente). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event, { verified: false })
  if (user.status === 'active') return { ok: true, alreadyVerified: true }
  await assertRateLimit(event, 'verify_resend', String(user.id))
  await sendVerificationEmail(user.id, user.email)
  return { ok: true }
})
