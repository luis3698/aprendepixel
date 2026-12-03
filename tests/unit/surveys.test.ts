import { describe, expect, it } from 'vitest'
import { calcularNps, PLANTILLA_ENCUESTA, resumirEncuesta, validarRespuestas } from '../../shared/utils/surveys'

describe('validarRespuestas', () => {
  it('acepta respuestas válidas y omite el texto opcional vacío', () => {
    const r = validarRespuestas(PLANTILLA_ENCUESTA, { p1: 9, p2: '4', p3: 5, p4: '  ' })
    expect(r).toEqual({ ok: true, respuestas: { p1: 9, p2: 4, p3: 5 } })
  })
  it('exige las obligatorias y los rangos', () => {
    expect(validarRespuestas(PLANTILLA_ENCUESTA, { p2: 4, p3: 5 }).ok).toBe(false)
    expect(validarRespuestas(PLANTILLA_ENCUESTA, { p1: 11, p2: 4, p3: 5 }).ok).toBe(false)
    expect(validarRespuestas(PLANTILLA_ENCUESTA, { p1: 5, p2: 0, p3: 5 }).ok).toBe(false)
  })
  it('recorta el texto largo', () => {
    const r = validarRespuestas(PLANTILLA_ENCUESTA, { p1: 9, p2: 4, p3: 5, p4: 'x'.repeat(900) })
    expect(r.ok && String(r.respuestas.p4).length).toBe(500)
  })
})

describe('calcularNps', () => {
  it('resta detractores a promotores', () => {
    expect(calcularNps([10, 9, 8, 7, 3])).toEqual({ n: 5, promotores: 2, pasivos: 2, detractores: 1, nps: 20 })
    expect(calcularNps([]).nps).toBeNull()
  })
})

describe('resumirEncuesta', () => {
  it('resume cada tipo de pregunta', () => {
    const r = resumirEncuesta(PLANTILLA_ENCUESTA, [
      { p1: 10, p2: 4, p3: 5, p4: 'Más juegos' },
      { p1: 6, p2: 2, p3: 4 },
    ])
    expect(r[0]).toMatchObject({ tipo: 'nps', n: 2, nps: 0 })
    expect(r[1]).toMatchObject({ tipo: 'escala', promedio: 3, distribucion: [0, 1, 0, 1, 0] })
    expect(r[3]).toMatchObject({ tipo: 'texto', n: 1, comentarios: ['Más juegos'] })
  })
})
