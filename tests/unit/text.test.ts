import { describe, expect, it } from 'vitest'
import { findTermsInText, parseColombianNumber } from '../../shared/utils/text'

describe('términos del glosario dentro de una lección', () => {
  const terms = [{ term: 'fracción' }, { term: 'ADN' }, { term: 'lugar' }, { term: "o'clock" }, { term: 'personaje principal' }]
  const found = (text: string) => findTermsInText(text, terms).map((t) => t.term)

  it('ignora tildes, mayúsculas y marcas de Markdown', () => {
    expect(found('Una **FRACCION** es…')).toEqual(['fracción'])
    expect(found('El adn guarda instrucciones')).toEqual(['ADN'])
  })
  it('acepta el plural', () => {
    expect(found('Las fracciones equivalentes')).toEqual(['fracción'])
    expect(found('Hay dos lugares')).toEqual(['lugar'])
  })
  it('solo palabras completas', () => {
    expect(found('fraccionamiento del terreno')).toEqual([])
    expect(found('ADNs? ADNx')).toEqual(['ADN'])
  })
  it('términos de varias palabras y con apóstrofo', () => {
    expect(found("It's seven o'clock")).toEqual(["o'clock"])
    expect(found('El personaje principal es Pipo')).toEqual(['personaje principal'])
  })
})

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
