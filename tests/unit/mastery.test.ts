import { describe, expect, it } from 'vitest'
import { competenciaMasDebil, MIN_RESPUESTAS_DOMINIO, nivelDominio, sumarDominio } from '../../shared/utils/mastery'

describe('nivelDominio', () => {
  it('sin datos suficientes no opina', () => {
    expect(nivelDominio(undefined)).toEqual({ pct: null, nivel: 'sin-datos' })
    expect(nivelDominio({ correct: 2, total: MIN_RESPUESTAS_DOMINIO - 1 }).nivel).toBe('sin-datos')
  })
  it('clasifica por porcentaje', () => {
    expect(nivelDominio({ correct: 1, total: 4 })).toEqual({ pct: 25, nivel: 'bajo' })
    expect(nivelDominio({ correct: 3, total: 5 })).toEqual({ pct: 60, nivel: 'medio' })
    expect(nivelDominio({ correct: 3, total: 4 })).toEqual({ pct: 75, nivel: 'alto' })
  })
})

describe('competenciaMasDebil', () => {
  it('elige la de menor porcentaje con datos suficientes', () => {
    expect(competenciaMasDebil({ 'MAT-1': { correct: 4, total: 5 }, 'MAT-2': { correct: 1, total: 5 }, 'LC-1': { correct: 0, total: 2 } })).toBe('MAT-2')
  })
  it('a igual porcentaje prefiere la que tiene más respuestas', () => {
    expect(competenciaMasDebil({ 'A-1': { correct: 2, total: 4 }, 'B-1': { correct: 5, total: 10 } })).toBe('B-1')
  })
  it('sin datos devuelve null', () => {
    expect(competenciaMasDebil({ 'A-1': { correct: 1, total: 1 } })).toBeNull()
  })
})

describe('sumarDominio', () => {
  it('suma ignorando estudiantes sin respuestas', () => {
    expect(sumarDominio([{ correct: 1, total: 2 }, undefined, { correct: 3, total: 4 }])).toEqual({ correct: 4, total: 6 })
  })
})
