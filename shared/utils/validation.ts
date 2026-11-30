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
    accountType: z.enum(['student', 'teacher', 'guardian']).default('student'),
    acceptTerms: z.literal(true, { error: 'Debes aceptar los términos y el aviso de privacidad.' }),
  })
  .refine((d) => d.email === d.emailConfirm, { path: ['emailConfirm'], message: 'Los correos no coinciden.' })

/** Datos del perfil que el servidor guarda al registrar (la contraseña la maneja Firebase). */
export const registerProfileSchema = z.object({
  alias: aliasSchema,
  accountType: z.enum(['student', 'teacher', 'guardian']).default('student'),
  acceptTerms: z.literal(true, { error: 'Debes aceptar los términos y el aviso de privacidad.' }),
  /** Código de paquete que entrega el colegio (opcional). */
  packageCode: z.string().trim().max(20).optional(),
})

export const onboardingSchema = z.object({
  gradeNumber: z.number().int().min(1).max(11),
  municipalityCode: z.string().regex(/^\d{5}$/).nullable(),
  schoolId: z.number().int().positive().nullable(),
  avatarCode: z.string().min(1).max(40),
})

export const CONSENT_VERSION = '2026-11'

export const ACCOUNT_TYPES = [
  { value: 'student', label: 'Estudiante', hint: 'Quiero aprender y practicar.' },
  { value: 'teacher', label: 'Docente', hint: 'Quiero crear grupos y seguir el avance de mi clase.' },
  { value: 'guardian', label: 'Acudiente', hint: 'Quiero acompañar el progreso de un estudiante.' },
] as const

/** Códigos de grupo y de acudiente: 8 caracteres sin letras ni números que se confundan (0/O, 1/I/L). */
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
export const codeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .transform((v) => v.replace(/[\s-]/g, ''))
  .pipe(z.string().length(8, 'El código tiene 8 caracteres.').regex(new RegExp(`^[${CODE_ALPHABET}]+$`), 'El código no es válido.'))
