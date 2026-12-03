import { describe, expect, it } from 'vitest'
import { COLOMBIA_GRID, GRID_COLS, GRID_ROWS, nivelMapa } from '../../shared/utils/colombia-grid'

describe('mapa de mosaicos de Colombia', () => {
  it('tiene los 32 departamentos y Bogotá, sin repetir códigos ni casillas', () => {
    expect(COLOMBIA_GRID).toHaveLength(33)
    expect(new Set(COLOMBIA_GRID.map((d) => d.code)).size).toBe(33)
    expect(new Set(COLOMBIA_GRID.map((d) => `${d.col},${d.row}`)).size).toBe(33)
    for (const d of COLOMBIA_GRID) {
      expect(d.col).toBeLessThan(GRID_COLS)
      expect(d.row).toBeLessThan(GRID_ROWS)
    }
  })
  it('asigna niveles relativos al máximo', () => {
    expect(nivelMapa(0, 10)).toBe(0)
    expect(nivelMapa(2, 10)).toBe(1)
    expect(nivelMapa(6, 10)).toBe(3)
    expect(nivelMapa(10, 10)).toBe(4)
  })
})
