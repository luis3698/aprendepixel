import { z } from 'zod'

/** Datos de un anuncio. Las fechas llegan como «AAAA-MM-DDTHH:MM» en hora de Colombia. */
export const announcementSchema = z
  .object({
    title: z.string().trim().min(3, 'Escribe un título.').max(100),
    body: z.string().trim().min(3, 'Escribe el mensaje.').max(400),
    link: pushLinkSchema.nullable().optional(),
    tone: z.enum(['info', 'success', 'warning']).default('info'),
    audience: z.enum(['all', 'student', 'teacher', 'guardian', 'school']).default('all'),
    schoolId: z.number().int().positive().nullable().optional(),
    startsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Fecha de inicio inválida.'),
    endsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Fecha de fin inválida.').nullable().optional(),
    active: z.boolean().default(true),
  })
  .refine((d) => d.audience !== 'school' || d.schoolId, { message: 'Elige el colegio.' })
  .refine((d) => !d.endsAt || d.endsAt > d.startsAt, { message: 'La fecha de fin debe ser después del inicio.' })

/** Hora de Colombia (UTC−5) → fecha UTC para guardar. */
const fromColombia = (local: string) => new Date(`${local}:00-05:00`)

export function announcementValues(d: z.infer<typeof announcementSchema>) {
  return {
    title: d.title,
    body: d.body,
    link: d.link || null,
    tone: d.tone,
    audience: d.audience,
    schoolId: d.audience === 'school' ? (d.schoolId ?? null) : null,
    startsAt: fromColombia(d.startsAt),
    endsAt: d.endsAt ? fromColombia(d.endsAt) : null,
    active: d.active,
  }
}
