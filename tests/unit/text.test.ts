import { describe, expect, it } from 'vitest'
import { parseColombianNumber } from '../../shared/utils/text'

describe('números escritos en formato colombiano', () => {
  it.each([
    ['68000', 68000],
    ['68.000', 68000],
    ['$ 68.000', 68000],
    ['1.234.567', 1234567],
    ['1.234.567,8', 1234567.8],
    ['2,5', 2.5],
    ['2.5', 2.5],
    ['0,75', 0.75],
    ['68,000', 68], // en Colombia la coma es decimal
    [' 20 ', 20],
    ['-3', -3],
  ])('%s → %d', (input, expected) => {
    expect(parseColombianNumber(input)).toBe(expected)
  })

  it.each(['', 'abc', '12a', '1..2', '5/8'])('%s no es un número', (input) => {
    expect(parseColombianNumber(input)).toBeNull()
  })
})
