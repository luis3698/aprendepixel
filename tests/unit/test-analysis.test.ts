import { describe, expect, it } from 'vitest'
import { analizarSimulacro, duracionCorta, type PreguntaAnalisis } from '../../shared/utils/test-analysis'

const p = (n: number, o: Partial<PreguntaAnalisis> = {}): PreguntaAnalisis => ({ n, correct: true, answered: true, ms: 10_000, changes: 1, competency: 'MAT-1', competencyName: 'Interpretación', ...o })

describe('analizarSimulacro', () => {
  const preguntas = [
    p(1, { ms: 5_000 }),
    p(2, { ms: 90_000, correct: false }),
    p(3, { ms: 30_000, changes: 3, correct: false, competency: 'MAT-2', competencyName: 'Formulación' }),
    p(4, { ms: null, answered: false, correct: false, changes: 0 }),
    p(5, { ms: 20_000, changes: 2 }),
  ]
  const a = analizarSimulacro(preguntas, { pct: 60, competencias: [{ code: 'MAT-1', name: 'I', pct: 50 }] }, { pct: 40, competencias: [{ code: 'MAT-1', name: 'I', pct: 30 }] })

  it('promedia solo las preguntas respondidas con tiempo', () => {
    expect(a.promedioMs).toBe(Math.round((5_000 + 90_000 + 30_000 + 20_000) / 4))
  })
  it('ordena las más lentas', () => {
    expect(a.lentas.map((x) => x.n)).toEqual([2, 3, 5, 1])
  })
  it('detecta dudas (2 o más cambios) y cuántas se acertaron', () => {
    expect(a.dudas.map((d) => d.n)).toEqual([3, 5])
    expect(a.dudasAcertadas).toBe(1)
  })
  it('cuenta las sin responder', () => {
    expect(a.sinResponder).toBe(1)
  })
  it('agrupa los errores por competencia', () => {
    expect(a.repasar).toEqual([
      { code: 'MAT-1', name: 'Interpretación', errores: 2 },
      { code: 'MAT-2', name: 'Formulación', errores: 1 },
    ])
  })
  it('compara con el intento anterior', () => {
    expect(a.comparacion).toEqual({ pctAntes: 40, pctAhora: 60, delta: 20, competencias: [{ code: 'MAT-1', name: 'I', antes: 30, ahora: 50, delta: 20 }] })
  })
  it('sin intento anterior no compara', () => {
    expect(analizarSimulacro(preguntas, { pct: 1, competencias: [] }, null).comparacion).toBeNull()
  })
})

describe('duracionCorta', () => {
  it('formatea segundos y minutos', () => {
    expect(duracionCorta(42_000)).toBe('42 s')
    expect(duracionCorta(65_000)).toBe('1 min 05 s')
  })
})
