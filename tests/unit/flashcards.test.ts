import { describe, expect, it } from 'vitest'
import { armarSesion, calificarTarjeta, claveTarjeta } from '../../shared/utils/flashcards'

describe('armarSesion', () => {
  it('pone primero las vencidas y completa con nuevas sin pasar el máximo de nuevas', () => {
    expect(armarSesion([1, 2], [10, 11, 12], 4, 8)).toEqual([1, 2, 10, 11])
    expect(armarSesion([], [10, 11, 12], 15, 2)).toEqual([10, 11])
    expect(armarSesion([1, 2, 3], [10], 2, 8)).toEqual([1, 2])
  })
})

describe('calificarTarjeta', () => {
  it('una nueva que se sabía pasa a la caja 2 (3 días)', () => {
    expect(calificarTarjeta(null, true, '2026-12-01')).toEqual({ box: 2, dueDate: '2026-12-04', mastered: false })
  })
  it('si no se sabía vuelve a la caja 1 (mañana)', () => {
    expect(calificarTarjeta(4, false, '2026-12-01')).toEqual({ box: 1, dueDate: '2026-12-02', mastered: false })
  })
  it('en la caja 5 queda dominada', () => {
    expect(calificarTarjeta(5, true, '2026-12-01').mastered).toBe(true)
  })
  it('arma la clave pública', () => {
    expect(claveTarjeta('mate-5', 'fraccion')).toBe('mate-5|fraccion')
  })
})
