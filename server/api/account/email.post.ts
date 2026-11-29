import { and, eq, isNull } from 'drizzle-orm'
import { z } from 'zod'
import { emailChangeRequests, users } from '../../database/schema'

/**
 * POST /api/account/email — solicita cambiar el correo. Exige la contraseña actual.
 * El cambio solo se aplica cuando la persona abre el enlace enviado al correo NUEVO;
 * al correo anterior se le avisa, por si no fue ella quien lo pidió.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { newEmail, password } = await readValidated(event, z.object({ newEmail: emailSchema, password: z.string().min(1).max(128) }))
  await assertRateLimit(event, 'verify_resend', `email-change:${user.id}`)
  const db = useDb()

  const [me] = await db.select({ passwordHash: users.passwordHash, email: users.email }).from(users).where(eq(users.id, user.id))
  if (!(await verifyPassword(me?.passwordHash ?? null, password))) {
    throw createError({ statusCode: 400, statusMessage: 'La contraseña no es correcta.', data: { field: 'password' } })
  }
  if (newEmail === me!.email) throw createError({ statusCode: 400, statusMessage: 'Ese ya es tu correo actual.', data: { field: 'newEmail' } })

  // Si el correo ya está en uso no se dice explícitamente (evita descubrir cuentas ajenas): no se envía nada.
  const [taken] = await db.select({ id: users.id }).from(users).where(eq(users.email, newEmail))
  if (!taken) {
    await db.update(emailChangeRequests).set({ usedAt: new Date() }).where(and(eq(emailChangeRequests.userId, user.id), isNull(emailChangeRequests.usedAt)))
    const token = randomToken()
    await db.insert(emailChangeRequests).values({ userId: user.id, newEmail, tokenHash: sha256(token), expiresAt: minutesFromNow(24 * 60) })
    await sendMail({
      to: newEmail,
      subject: 'Confirma tu nuevo correo en AprendePixel',
      ...mailTemplate({
        title: 'Confirma tu nuevo correo',
        intro: 'Pediste usar esta dirección para tu cuenta de AprendePixel.',
        cta: 'Confirmar el cambio',
        url: siteUrl(`/api/account/email/confirm?token=${token}`),
        outro: 'El enlace vence en 24 horas. Si no lo pediste, ignora este mensaje: tu cuenta no cambiará.',
      }),
    })
    await sendMail({
      to: me!.email,
      subject: 'Se pidió cambiar el correo de tu cuenta',
      ...mailTemplate({
        title: 'Aviso de seguridad',
        intro: 'Alguien pidió cambiar el correo de tu cuenta de AprendePixel. El cambio solo se aplica si se confirma desde la nueva dirección.',
        cta: 'No fui yo: cambiar mi contraseña',
        url: siteUrl('/recuperar'),
        outro: 'Si no fuiste tú, restablece tu contraseña cuanto antes: al hacerlo se cancela este cambio de correo y se cierran todas las sesiones.',
      }),
    })
  }
  return { ok: true }
})
