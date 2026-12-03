import { describe, expect, it } from 'vitest'
import { JEFES, jefePara, reglasBatalla, simularBatalla } from '../../shared/utils/boss'

describe('jefes', () => {
  it('todos los sprites son de 12 × 12 y usan colores de su paleta', () => {
    for (const j of JEFES) {
      expect(j.map).toHaveLength(12)
      for (const fila of j.map) {
        expect(fila).toHaveLength(12)
        for (const ch of fila) if (ch !== '.') expect(j.palette[ch], `${j.id}: ${ch}`).toBeTruthy()
      }
    }
  })
  it('el jefe de un módulo es estable y la evaluación final usa el dragón', () => {
    expect(jefePara('modulo-1').id).toBe(jefePara('modulo-1').id)
    expect(jefePara('cualquiera', true).id).toBe('dragon')
  })
})

describe('batalla', () => {
  it('la vida del jefe son los aciertos para aprobar', () => {
    expect(reglasBatalla(10, 60)).toEqual({ vidaJefe: 6, corazones: 5 })
    expect(reglasBatalla(8, 70)).toEqual({ vidaJefe: 6, corazones: 3 })
  })
  it('vencer al jefe coincide con aprobar', () => {
    const ok = [true, false, true, true, false, true, true, true, false, false]
    const b = simularBatalla(ok, 60, true)
    expect(b.turnos.at(-1)).toMatchObject({ vidaJefe: 0 })
    expect(b.turnos).toHaveLength(8) // termina al sexto acierto
  })
  it('si fallas demasiado, el jefe gana', () => {
    const b = simularBatalla([false, false, false, true, false, false], 70, false)
    expect(b.turnos.at(-1)).toMatchObject({ corazones: 0 })
    expect(b.ganada).toBe(false)
  })
})
