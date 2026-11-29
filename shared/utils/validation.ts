import { z } from 'zod'

/** Reglas de validación compartidas entre la interfaz y el servidor. */

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254, 'El correo es demasiado largo.')
  .email('Escribe un correo válido, por ejemplo nombre@correo.com.')

export const passwordSchema = z
  .string()
  .min(8, 'La contraseña debe tener al menos 8 caracteres.')
  .max(128, 'La contraseña no puede tener más de 128 caracteres.')
  .refine((v) => /[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(v) && /\d/.test(v), 'Usa letras y al menos un número.')

export const aliasSchema = z
  .string()
  .trim()
  .min(3, 'El alias debe tener al menos 3 caracteres.')
  .max(30, 'El alias puede tener máximo 30 caracteres.')
  .regex(/^[\p{L}\p{N}_.-]+$/u, 'Usa solo letras, números, punto, guion o guion bajo (sin espacios).')

export const registerSchema = z
  .object({
    email: emailSchema,
    emailConfirm: emailSchema,
    password: passwordSchema,
    alias: aliasSchema,
    acceptTerms: z.literal(true, { error: 'Debes aceptar los términos y el aviso de privacidad.' }),
  })
  .refine((d) => d.email === d.emailConfirm, { path: ['emailConfirm'], message: 'Los correos no coinciden.' })

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1).max(128) })

export const resetPasswordSchema = z.object({ token: z.string().min(20).max(100), password: passwordSchema })

export const onboardingSchema = z.object({
  gradeNumber: z.number().int().min(1).max(11),
  municipalityCode: z.string().regex(/^\d{5}$/).nullable(),
  schoolId: z.number().int().positive().nullable(),
  avatarCode: z.string().min(1).max(40),
})

export const CONSENT_VERSION = '2026-11'
