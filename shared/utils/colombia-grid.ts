/**
 * Mapa de mosaicos de Colombia: cada departamento (y Bogotá) es una casilla de una cuadrícula que respeta,
 * aproximadamente, su posición geográfica. Es liviano, se lee bien en el celular y cada casilla tiene el mismo
 * peso visual (los departamentos grandes y poco poblados no dominan el mapa).
 * Claves: código DANE del departamento. col/row empiezan en 0.
 */
export const COLOMBIA_GRID: { code: string; abbr: string; col: number; row: number }[] = [
  { code: '88', abbr: 'SAP', col: 0, row: 0 },
  { code: '44', abbr: 'LAG', col: 5, row: 0 },
  { code: '08', abbr: 'ATL', col: 3, row: 1 },
  { code: '47', abbr: 'MAG', col: 4, row: 1 },
  { code: '20', abbr: 'CES', col: 5, row: 1 },
  { code: '23', abbr: 'COR', col: 2, row: 2 },
  { code: '70', abbr: 'SUC', col: 3, row: 2 },
  { code: '13', abbr: 'BOL', col: 4, row: 2 },
  { code: '54', abbr: 'NSA', col: 5, row: 2 },
  { code: '27', abbr: 'CHO', col: 1, row: 3 },
  { code: '05', abbr: 'ANT', col: 2, row: 3 },
  { code: '68', abbr: 'SAN', col: 3, row: 3 },
  { code: '15', abbr: 'BOY', col: 4, row: 3 },
  { code: '81', abbr: 'ARA', col: 5, row: 3 },
  { code: '66', abbr: 'RIS', col: 1, row: 4 },
  { code: '17', abbr: 'CAL', col: 2, row: 4 },
  { code: '25', abbr: 'CUN', col: 3, row: 4 },
  { code: '85', abbr: 'CAS', col: 4, row: 4 },
  { code: '99', abbr: 'VIC', col: 5, row: 4 },
  { code: '76', abbr: 'VAL', col: 0, row: 5 },
  { code: '63', abbr: 'QUI', col: 1, row: 5 },
  { code: '73', abbr: 'TOL', col: 2, row: 5 },
  { code: '11', abbr: 'BOG', col: 3, row: 5 },
  { code: '50', abbr: 'MET', col: 4, row: 5 },
  { code: '94', abbr: 'GUA', col: 5, row: 5 },
  { code: '19', abbr: 'CAU', col: 0, row: 6 },
  { code: '41', abbr: 'HUI', col: 1, row: 6 },
  { code: '18', abbr: 'CAQ', col: 2, row: 6 },
  { code: '95', abbr: 'GUV', col: 3, row: 6 },
  { code: '97', abbr: 'VAU', col: 4, row: 6 },
  { code: '52', abbr: 'NAR', col: 0, row: 7 },
  { code: '86', abbr: 'PUT', col: 1, row: 7 },
  { code: '91', abbr: 'AMA', col: 2, row: 7 },
]

export const GRID_COLS = 6
export const GRID_ROWS = 8

/** Escala de 5 niveles (0 = sin datos) para colorear el mapa según el valor relativo al máximo. */
export function nivelMapa(valor: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (!valor || !max) return 0
  const r = valor / max
  return r > 0.75 ? 4 : r > 0.5 ? 3 : r > 0.25 ? 2 : 1
}
