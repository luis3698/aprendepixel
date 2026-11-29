import { describe, expect, it } from 'vitest'
import { addDays, colombiaDate, computeStreak, isoWeek, levelFor, periodId } from '../../shared/utils/gamification'

const seq = (start: string, n: number) => Array.from({ length: n }, (_, i) => addDays(start, i))

describe('fechas', () => {
  it('usa la hora de Colombia (UTC−5)', () => {
    expect(colombiaDate(new Date('2026-11-30T03:00:00Z'))).toBe('2026-11-29') // 10 p. m. en Colombia
    expect(colombiaDate(new Date('2026-11-30T06:00:00Z'))).toBe('2026-11-30')
  })
  it('semanas ISO', () => {
    expect(isoWeek('2026-11-30')).toBe('2026-W49') // lunes
    expect(isoWeek('2026-11-29')).toBe('2026-W48') // domingo
    expect(isoWeek('2027-01-01')).toBe('2026-W53')
    expect(periodId('weekly', '2026-11-30')).toBe(202649)
    expect(periodId('daily', '2026-11-30')).toBe(20261130)
  })
})

describe('racha', () => {
  it('sin actividad', () => {
    expect(computeStreak([], '2026-11-30')).toMatchObject({ current: 0, best: 0, status: 'none' })
  })

  it('días consecutivos, hoy hecho', () => {
    const r = computeStreak(seq('2026-11-25', 6), '2026-11-30')
    expect(r).toMatchObject({ current: 6, best: 6, status: 'done_today' })
  })

  it('ayer fue el último día: sigue viva pero pendiente', () => {
    expect(computeStreak(seq('2026-11-26', 4), '2026-11-30')).toMatchObject({ current: 4, status: 'pending_today' })
  })

  it('duplicados y desorden no cambian el resultado', () => {
    const a = computeStreak(['2026-11-29', '2026-11-28', '2026-11-29', '2026-11-30'], '2026-11-30')
    expect(a.current).toBe(3)
  })

  it('un día perdido sin protector reinicia la racha', () => {
    // lun y mar (aún sin protector), falta mié, estudia jue: se reinicia.
    // El jueves completa 3 días en la semana y GANA un protector, pero llega tarde para cubrir el miércoles.
    const r = computeStreak(['2026-11-23', '2026-11-24', '2026-11-26'], '2026-11-26')
    expect(r).toMatchObject({ current: 1, best: 2, freezes: 1, frozenDays: [] })
  })

  it('3 días en una semana ganan un protector que cubre un día perdido', () => {
    // lun-mar-mié (gana protector), falta jueves, estudia viernes
    const r = computeStreak(['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-27'], '2026-11-27')
    expect(r.current).toBe(5)
    expect(r.frozenDays).toEqual(['2026-11-26'])
    expect(r.freezes).toBe(0)
  })

  it('dos días perdidos seguidos reinician aunque haya protector', () => {
    const r = computeStreak(['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-28'], '2026-11-28')
    expect(r.current).toBe(1)
    expect(r.best).toBe(3)
  })

  it('racha rota respecto a hoy se muestra en 0 pero conserva la mejor', () => {
    const r = computeStreak(seq('2026-11-01', 10), '2026-11-30')
    expect(r).toMatchObject({ current: 0, best: 10, status: 'broken' })
  })

  it('máximo 2 protectores guardados', () => {
    const r = computeStreak(seq('2026-11-02', 21), '2026-11-22') // 3 semanas completas
    expect(r.freezes).toBe(2)
  })

  it('ignora fechas futuras', () => {
    expect(computeStreak(['2026-12-25'], '2026-11-30').status).toBe('none')
  })
})

describe('niveles', () => {
  it('umbrales', () => {
    expect(levelFor(0)).toMatchObject({ level: 1, title: 'Novato pixel', progressPct: 0 })
    expect(levelFor(175)).toMatchObject({ level: 2, nextMin: 250, progressPct: 50 })
    expect(levelFor(5000)).toMatchObject({ level: 8, nextMin: null, progressPct: 100 })
  })
})
