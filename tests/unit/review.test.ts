import { describe, expect, it } from 'vitest'
import { scheduleAfterMistake, scheduleAfterReview } from '../../shared/utils/review'

const today = '2026-11-30'

describe('repaso espaciado (Leitner)', () => {
  it('un error programa la pregunta en la caja 1 para mañana', () => {
    expect(scheduleAfterMistake(today)).toEqual({ box: 1, dueDate: '2026-12-01', mastered: false })
  })

  it('cada acierto sube una caja con intervalos 3, 7, 14 y 30 días', () => {
    expect(scheduleAfterReview(1, true, today)).toMatchObject({ box: 2, dueDate: '2026-12-03' })
    expect(scheduleAfterReview(2, true, today)).toMatchObject({ box: 3, dueDate: '2026-12-07' })
    expect(scheduleAfterReview(3, true, today)).toMatchObject({ box: 4, dueDate: '2026-12-14' })
    expect(scheduleAfterReview(4, true, today)).toMatchObject({ box: 5, dueDate: '2026-12-30' })
  })

  it('acertar en la caja 5 la da por dominada', () => {
    expect(scheduleAfterReview(5, true, today)).toMatchObject({ mastered: true })
  })

  it('un error en cualquier caja vuelve a la caja 1', () => {
    for (const box of [1, 2, 3, 4, 5]) {
      expect(scheduleAfterReview(box, false, today)).toEqual({ box: 1, dueDate: '2026-12-01', mastered: false })
    }
  })

  it('cruza correctamente fin de mes y de año', () => {
    expect(scheduleAfterReview(4, true, '2026-12-15')).toMatchObject({ dueDate: '2027-01-14' })
  })
})
