import { z } from 'zod'

/**
 * Plan de estudio semanal: a qué hora estudia la persona cada día. El servidor envía un recordatorio
 * por notificación push a esa hora (hora de Colombia), salvo que ya haya estudiado ese día.
 */
export const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const

export const studyPlanSchema = z.object({
  plan: z
    .array(
      z.object({
        weekday: z.number().int().min(0).max(6),
        time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Hora inválida.').refine((t) => t >= '05:00' && t <= '22:00', 'Elige una hora entre las 5:00 a. m. y las 10:00 p. m.'),
        minutes: z.number().int().min(5).max(180),
      }),
    )
    .max(7)
    .refine((p) => new Set(p.map((x) => x.weekday)).size === p.length, 'Cada día solo puede tener una sesión.'),
})
export type StudySlot = z.infer<typeof studyPlanSchema>['plan'][number]

const CO_OFFSET_MS = 5 * 60 * 60 * 1000

/** Día de la semana (0 = domingo) y hora «HH:MM» en Colombia. */
export function colombiaClock(d: Date = new Date()) {
  const co = new Date(d.getTime() - CO_OFFSET_MS)
  return { weekday: co.getUTCDay(), time: co.toISOString().slice(11, 16), date: co.toISOString().slice(0, 10) }
}

/** ¿Toca enviar el recordatorio? (hora del plan dentro de los últimos `windowMin` minutos y no enviado hoy). */
export function reminderDue(slot: { weekday: number; time: string; lastRemindedOn: string | null }, now: Date, windowMin = 10): boolean {
  const c = colombiaClock(now)
  if (slot.weekday !== c.weekday || slot.lastRemindedOn === c.date) return false
  const [h, m] = slot.time.split(':').map(Number) as [number, number]
  const [nh, nm] = c.time.split(':').map(Number) as [number, number]
  const diff = nh * 60 + nm - (h * 60 + m)
  return diff >= 0 && diff < windowMin
}

/** Próxima sesión del plan a partir de ahora (para mostrarla en pantalla). */
export function nextSession(plan: StudySlot[], now: Date = new Date()): { weekday: number; time: string; inDays: number } | null {
  if (!plan.length) return null
  const c = colombiaClock(now)
  for (let i = 0; i < 8; i++) {
    const wd = (c.weekday + i) % 7
    const slot = plan.find((p) => p.weekday === wd && (i > 0 || p.time > c.time))
    if (slot) return { weekday: wd, time: slot.time, inDays: i }
  }
  return null
}

/** «7:30 p. m.» a partir de «19:30». */
export function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number) as [number, number]
  const suffix = h < 12 ? 'a. m.' : 'p. m.'
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${suffix}`
}
