import { describe, expect, it } from 'vitest'
import { parseCsv, rowsToAccounts } from '../../shared/utils/account-import'

describe('importar cuentas desde Excel o CSV', () => {
  it('encuentra las columnas por su título, en cualquier orden', () => {
    const r = rowsToAccounts([
      ['Grado', 'Apodo', 'Correo electrónico'],
      ['5', 'Ana_P', 'Ana.Perez@Colegio.edu.co'],
      ['5', 'LuisG', 'luis@colegio.edu.co'],
    ])
    expect(r).toEqual([
      { line: 2, email: 'ana.perez@colegio.edu.co', alias: 'Ana_P', error: null },
      { line: 3, email: 'luis@colegio.edu.co', alias: 'LuisG', error: null },
    ])
  })

  it('sin títulos usa la columna con correos y la siguiente', () => {
    const r = rowsToAccounts([['ana@x.co', 'AnaX'], ['', ''], ['luis@x.co', 'LuisX']])
    expect(r.map((x) => [x.line, x.email, x.error])).toEqual([
      [1, 'ana@x.co', null],
      [2, 'luis@x.co', null],
    ])
  })

  it('marca correos inválidos, alias cortos y correos repetidos', () => {
    const r = rowsToAccounts([['correo', 'alias'], ['no-es-correo', 'Ana_P'], ['a@x.co', 'AB'], ['b@x.co', 'Bea'], ['B@x.co', 'Bea2']])
    expect(r.map((x) => x.error === null)).toEqual([false, false, true, false])
    expect(r[3]!.error).toContain('repetido')
  })

  it('lee CSV con punto y coma, comas, tabuladores y comillas', () => {
    expect(parseCsv('﻿correo;alias\r\nana@x.co;"Ana; P"')).toEqual([['correo', 'alias'], ['ana@x.co', 'Ana; P']])
    expect(parseCsv('correo,alias\nana@x.co,Ana')).toEqual([['correo', 'alias'], ['ana@x.co', 'Ana']])
    expect(parseCsv('correo\talias\nana@x.co\tAna')).toEqual([['correo', 'alias'], ['ana@x.co', 'Ana']])
  })
})
