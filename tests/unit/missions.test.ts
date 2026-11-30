import { describe, expect, it } from 'vitest'
import { ACTIVE_SLOTS, pickChallenges, type MissionFacts } from '../../shared/utils/missions'

const base = (overrides: Partial<Record<string, number>> = {}) => [
  { code: 'D_LESSON', period: 'daily' as const, title: 'Completa 1 lección hoy', target: 1, value: overrides.D_LESSON ?? 0, reward: 5 },
  { code: 'D_PRACTICE', period: 'daily' as const, title: 'Acierta 5 preguntas', target: 5, value: overrides.D_PRACTICE ?? 0, reward: 5 },
  { code: 'W_DAYS', period: 'weekly' as const, title: 'Estudia 3 días', target: 3, value: overrides.W_DAYS ?? 0, reward: 15 },
  { code: 'W_PASS', period: 'weekly' as const, title: 'Aprueba 1 reto', target: 1, value: overrides.W_PASS ?? 0, reward: 15 },
]
const facts = (f: Partial<MissionFacts> = {}): MissionFacts => ({
  base: base(),
  nextLesson: null,
  nearlyDone: null,
  untriedArea: null,
  reviewDue: 0,
  diagnosticDone: true,
  mockDone: true,
  adaptiveToday: 10,
  streak: 0,
  activeToday: false,
  grade: 5,
  ...f,
})

describe('retos dinámicos', () => {
  it('un reto cumplido pasa a «Cumplidos» y otra misión ocupa su lugar', () => {
    const before = pickChallenges(facts({ reviewDue: 3 }))
    expect(before.active.map((c) => c.code)).toContain('D_LESSON')
    const after = pickChallenges(facts({ base: base({ D_LESSON: 1 }), reviewDue: 3 }))
    expect(after.completed.map((c) => c.code)).toEqual(['D_LESSON'])
    expect(after.active.map((c) => c.code)).not.toContain('D_LESSON')
    expect(after.active.map((c) => c.code)).toContain('M_REVIEW')
  })

  it('las misiones dependen del progreso', () => {
    const nuevo = pickChallenges(facts({ base: base({ D_LESSON: 1, D_PRACTICE: 5, W_DAYS: 3, W_PASS: 1 }), diagnosticDone: false, untriedArea: { code: 'ingles', name: 'Inglés' }, adaptiveToday: 0 }))
    expect(nuevo.active.map((c) => c.code)).toEqual(['M_DIAGNOSTIC', 'M_ADAPTIVE', 'M_NEW_AREA'])
    const avanzado = pickChallenges(facts({ base: base({ D_LESSON: 1, D_PRACTICE: 5, W_DAYS: 3, W_PASS: 1 }), nearlyDone: { slug: 'x', title: 'Fracciones', pct: 75 } }))
    expect(avanzado.active[0]?.code).toBe('M_FINISH_COURSE')
    expect(avanzado.active[0]?.value).toBe(75)
  })

  it('si la racha está en riesgo, salvarla es lo primero entre las misiones', () => {
    const r = pickChallenges(facts({ base: base({ D_LESSON: 1, D_PRACTICE: 5, W_DAYS: 3, W_PASS: 1 }), streak: 6, activeToday: false, reviewDue: 2 }))
    expect(r.active[0]?.code).toBe('M_SAVE_STREAK')
    expect(r.active[0]?.title).toContain('6 días')
  })

  it('nunca muestra más de los espacios disponibles', () => {
    const r = pickChallenges(facts({ reviewDue: 5, diagnosticDone: false, mockDone: false, adaptiveToday: 0, untriedArea: { code: 'ciencias', name: 'Ciencias' }, nextLesson: { courseSlug: 'a', courseTitle: 'A', lessonKey: 'b', lessonTitle: 'B' } }))
    expect(r.active.length).toBe(ACTIVE_SLOTS)
  })
})
