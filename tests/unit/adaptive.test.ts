import { describe, expect, it } from 'vitest'
import { expectedScore, adaptiveLevel, pickQuestion, targetDifficulty, updateRating } from '../../shared/utils/adaptive'

describe('práctica adaptativa', () => {
  it('la probabilidad esperada es 50 % cuando nivel y dificultad coinciden', () => {
    expect(expectedScore(3, 3)).toBeCloseTo(0.5)
    expect(expectedScore(4, 2)).toBeGreaterThan(0.9)
  })

  it('acertar sube el nivel y fallar lo baja', () => {
    expect(updateRating(2, 2, true, 0)).toBeGreaterThan(2)
    expect(updateRating(2, 2, false, 0)).toBeLessThan(2)
  })

  it('acertar una difícil sube más que acertar una fácil', () => {
    const hard = updateRating(2, 4, true, 0) - 2
    const easy = updateRating(2, 1, true, 0) - 2
    expect(hard).toBeGreaterThan(easy)
  })

  it('el paso se vuelve más pequeño con la experiencia', () => {
    expect(updateRating(3, 3, true, 0) - 3).toBeGreaterThan(updateRating(3, 3, true, 100) - 3)
  })

  it('el nivel se mantiene entre 1 y 5', () => {
    let r = 4.9
    for (let i = 0; i < 20; i++) r = updateRating(r, 5, true, 0)
    expect(r).toBeLessThanOrEqual(5)
    r = 1.1
    for (let i = 0; i < 20; i++) r = updateRating(r, 1, false, 0)
    expect(r).toBeGreaterThanOrEqual(1)
  })

  it('la meta queda un poco por encima del nivel', () => {
    expect(targetDifficulty(2)).toBe(2)
    expect(targetDifficulty(2.4)).toBe(3)
    expect(targetDifficulty(5)).toBe(5)
    expect(targetDifficulty(0.5)).toBe(1)
  })

  it('elige la dificultad más cercana y prefiere las menos vistas', () => {
    const qs = [
      { id: 1, difficulty: 1, timesSeen: 0 },
      { id: 2, difficulty: 3, timesSeen: 2 },
      { id: 3, difficulty: 3, timesSeen: 0 },
      { id: 4, difficulty: 5, timesSeen: 0 },
    ]
    expect(pickQuestion(qs, 3)?.id).toBe(3)
    expect(pickQuestion([], 3)).toBeNull()
  })

  it('nombres de nivel', () => {
    expect(adaptiveLevel(1)).toBe('Explorando')
    expect(adaptiveLevel(3)).toBe('Seguro')
    expect(adaptiveLevel(5)).toBe('Experto')
  })
})
