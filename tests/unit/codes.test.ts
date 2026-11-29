import { describe, expect, it } from 'vitest'
import { CODE_ALPHABET, codeSchema } from '../../shared/utils/validation'

describe('códigos de grupo y de acudiente', () => {
  it('el alfabeto excluye caracteres que se confunden', () => {
    for (const ch of ['0', 'O', '1', 'I', 'L']) expect(CODE_ALPHABET).not.toContain(ch)
  })

  it.each([
    ['PJGAPD5S', 'PJGAPD5S'],
    ['pjgapd5s', 'PJGAPD5S'],
    ['pjga-pd5s', 'PJGAPD5S'],
    ['  PJGA PD5S ', 'PJGAPD5S'],
  ])('normaliza %s → %s', (input, expected) => {
    expect(codeSchema.parse(input)).toBe(expected)
  })

  it.each(['PJGAPD5', 'PJGAPD5SX', 'PJGAPD0S', 'PJGA$D5S', ''])('rechaza %s', (input) => {
    expect(codeSchema.safeParse(input).success).toBe(false)
  })
})
