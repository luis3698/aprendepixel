import { describe, expect, it } from 'vitest'
import { colombiaClock, formatTime, nextSession, reminderDue, studyPlanSchema } from '../../shared/utils/study-plan'

// 2026-12-01 es martes. 00:30 UTC = lunes 30 de noviembre, 7:30 p. m. en Colombia.
const at = (iso: string) => new Date(iso)

describe('plan de estudio', () => {
  it('usa la hora de Colombia (UTC−5)', () => {
    expect(colombiaClock(at('2026-12-01T00:30:00Z'))).toEqual({ weekday: 1, time: '19:30', date: '2026-11-30' })
  })

  it('el recordatorio se envía dentro de la ventana y una sola vez por día', () => {
    const slot = { weekday: 1, time: '19:30', lastRemindedOn: null }
    expect(reminderDue(slot, at('2026-12-01T00:30:00Z'))).toBe(true)
    expect(reminderDue(slot, at('2026-12-01T00:38:00Z'))).toBe(true)
    expect(reminderDue(slot, at('2026-12-01T00:41:00Z'))).toBe(false)
    expect(reminderDue(slot, at('2026-12-01T00:25:00Z'))).toBe(false)
    expect(reminderDue({ ...slot, lastRemindedOn: '2026-11-30' }, at('2026-12-01T00:32:00Z'))).toBe(false)
    expect(reminderDue({ ...slot, weekday: 2 }, at('2026-12-01T00:30:00Z'))).toBe(false)
  })

  it('calcula la próxima sesión', () => {
    const plan = [{ weekday: 1, time: '19:00', minutes: 20 }, { weekday: 3, time: '16:00', minutes: 30 }]
    expect(nextSession(plan, at('2026-12-01T00:30:00Z'))).toEqual({ weekday: 3, time: '16:00', inDays: 2 })
    expect(nextSession(plan, at('2026-11-30T20:00:00Z'))).toEqual({ weekday: 1, time: '19:00', inDays: 0 })
  })

  it('valida horas y días repetidos', () => {
    expect(studyPlanSchema.safeParse({ plan: [{ weekday: 1, time: '23:30', minutes: 20 }] }).success).toBe(false)
    expect(studyPlanSchema.safeParse({ plan: [{ weekday: 1, time: '19:00', minutes: 20 }, { weekday: 1, time: '20:00', minutes: 20 }] }).success).toBe(false)
    expect(studyPlanSchema.safeParse({ plan: [{ weekday: 1, time: '19:00', minutes: 20 }] }).success).toBe(true)
    expect(formatTime('19:05')).toBe('7:05 p. m.')
    expect(formatTime('00:00')).toBe('12:00 a. m.')
  })
})
