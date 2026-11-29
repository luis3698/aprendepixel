import { describe, expect, it } from 'vitest'
import { csvCell, toCsv } from '../../shared/utils/csv'

describe('exportación CSV', () => {
  it('escapa separadores, comillas y saltos de línea', () => {
    expect(csvCell('a;b')).toBe('"a;b"')
    expect(csvCell('di "hola"')).toBe('"di ""hola"""')
    expect(csvCell('línea\notra')).toBe('"línea\notra"')
  })
  it('neutraliza fórmulas de Excel', () => {
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`)
    expect(csvCell('+1')).toBe("'+1")
    expect(csvCell('@SUM')).toBe("'@SUM")
  })
  it('números y vacíos', () => {
    expect(csvCell(75)).toBe('75')
    expect(csvCell(null)).toBe('')
  })
  it('incluye BOM y separa por punto y coma', () => {
    expect(toCsv([['a', 'b'], [1, 2]])).toBe('﻿a;b\r\n1;2\r\n')
  })
})
