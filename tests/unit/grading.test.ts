import { describe, expect, it } from 'vitest'
import { grade, normalizeAnswer, solutionFor, type AnswerKey } from '../../server/utils/grading'

const opt = (key: string, extra: Partial<AnswerKey['options'][number]> = {}) => ({
  key,
  isCorrect: false,
  matchKey: null,
  correctPosition: null,
  ...extra,
})

describe('grading', () => {
  it('single_choice: solo la opción correcta', () => {
    const k: AnswerKey = { type: 'single_choice', options: [opt('a'), opt('b', { isCorrect: true })] }
    expect(grade(k, { option: 'b' })).toBe(true)
    expect(grade(k, { option: 'a' })).toBe(false)
    expect(grade(k, { option: 'z' })).toBe(false)
  })

  it('true_false', () => {
    const k: AnswerKey = { type: 'true_false', options: [opt('v', { isCorrect: true }), opt('f')] }
    expect(grade(k, { option: 'v' })).toBe(true)
    expect(grade(k, { option: 'f' })).toBe(false)
  })

  it('multi_choice: exige todas las correctas y ninguna incorrecta', () => {
    const k: AnswerKey = { type: 'multi_choice', options: [opt('a', { isCorrect: true }), opt('b'), opt('c', { isCorrect: true })] }
    expect(grade(k, { options: ['c', 'a'] })).toBe(true)
    expect(grade(k, { options: ['a'] })).toBe(false)
    expect(grade(k, { options: ['a', 'b', 'c'] })).toBe(false)
    expect(grade(k, { options: ['a', 'a', 'c'] })).toBe(true)
  })

  it('ordering', () => {
    const k: AnswerKey = { type: 'ordering', options: [opt('x', { correctPosition: 2 }), opt('y', { correctPosition: 1 }), opt('z', { correctPosition: 3 })] }
    expect(grade(k, { order: ['y', 'x', 'z'] })).toBe(true)
    expect(grade(k, { order: ['x', 'y', 'z'] })).toBe(false)
    expect(grade(k, { order: ['y', 'x'] })).toBe(false)
    expect(solutionFor(k)).toEqual({ order: ['y', 'x', 'z'] })
  })

  it('matching', () => {
    const k: AnswerKey = { type: 'matching', options: [opt('a', { matchKey: '1/2' }), opt('b', { matchKey: '1/4' })] }
    expect(grade(k, { pairs: { a: '1/2', b: '1/4' } })).toBe(true)
    expect(grade(k, { pairs: { a: '1/4', b: '1/2' } })).toBe(false)
    expect(grade(k, { pairs: { a: '1/2' } })).toBe(false)
  })

  it('numeric con tolerancia', () => {
    const k: AnswerKey = { type: 'numeric', options: [], numeric: { value: 0.75, tolerance: 0.01 } }
    expect(grade(k, { value: 0.75 })).toBe(true)
    expect(grade(k, { value: 0.755 })).toBe(true)
    expect(grade(k, { value: 0.8 })).toBe(false)
    expect(grade(k, { value: '0.75' })).toBe(false)
  })

  it('short_text ignora tildes, mayúsculas y puntuación', () => {
    const k: AnswerKey = { type: 'short_text', options: [], accepted: ['denominador'] }
    expect(grade(k, { text: '  Denominadór. ' })).toBe(true)
    expect(grade(k, { text: 'numerador' })).toBe(false)
    expect(grade(k, { text: '' })).toBe(false)
    expect(normalizeAnswer('¡Tres Cuartos!')).toBe('tres cuartos')
  })

  it('respuestas malformadas nunca se califican como correctas', () => {
    const k: AnswerKey = { type: 'single_choice', options: [opt('a', { isCorrect: true })] }
    expect(grade(k, null)).toBe(false)
    expect(grade(k, { option: 123 })).toBe(false)
    expect(grade(k, 'a')).toBe(false)
  })
})
