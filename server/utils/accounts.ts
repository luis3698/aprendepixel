import type { H3Event } from 'h3'
import type { z } from 'zod'
import { emailVerificationTokens, passwordResetTokens } from '../database/schema'

/** Valida el cuerpo de la petición con Zod y responde 400 con el primer mensaje legible. */
export async function readValidated<T extends z.ZodType>(event: H3Event, schema: T): Promise<z.infer<T>> {
  const body = await readBody(event).catch(() => ({}))
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    throw createError({
      statusCode: 400,
      statusMessage: issue?.message ?? 'Datos inválidos.',
      data: { field: issue?.path.join('.') },
    })
  }
  return parsed.data
}

export async function sendVerificationEmail(userId: number, email: string) {
  const token = randomToken()
  await useDb().insert(emailVerificationTokens).values({ userId, tokenHash: sha256(token), expiresAt: minutesFromNow(24 * 60) })
  const url = siteUrl(`/api/auth/verify?token=${token}`)
  await sendMail({
    to: email,
    subject: 'Confirma tu correo en AprendePixel',
    ...mailTemplate({
      title: '¡Ya casi! Confirma tu correo',
      intro: 'Recibimos una solicitud para crear una cuenta en AprendePixel con este correo.',
      cta: 'Confirmar mi correo',
      url,
      outro: 'El enlace vence en 24 horas. Si no fuiste tú, ignora este mensaje y no se creará ninguna cuenta activa.',
    }),
  })
}

export async function sendPasswordResetEmail(userId: number, email: string) {
  const token = randomToken()
  await useDb().insert(passwordResetTokens).values({ userId, tokenHash: sha256(token), expiresAt: minutesFromNow(60) })
  const url = siteUrl(`/restablecer?token=${token}`)
  await sendMail({
    to: email,
    subject: 'Restablece tu contraseña de AprendePixel',
    ...mailTemplate({
      title: 'Restablece tu contraseña',
      intro: 'Alguien (ojalá tú) pidió cambiar la contraseña de tu cuenta.',
      cta: 'Crear nueva contraseña',
      url,
      outro: 'El enlace vence en 1 hora y solo se puede usar una vez. Si no lo pediste, ignora este correo: tu contraseña sigue igual.',
    }),
  })
}
