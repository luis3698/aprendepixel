import { describe, expect, it } from 'vitest'
import { clasificar, inicioSemana, limitesSemana, resultado, siguienteLiga, tiempoRestante, zonas } from '../../shared/utils/leagues'

describe('semana de Colombia', () => {
  it('empieza el lunes en hora de Colombia', () => {
    expect(inicioSemana(new Date('2026-12-03T15:00:00Z'))).toBe('2026-11-30') // jueves
    expect(inicioSemana(new Date('2026-12-07T04:00:00Z'))).toBe('2026-11-30') // domingo 11 p. m. en Colombia
    expect(inicioSemana(new Date('2026-12-07T05:00:00Z'))).toBe('2026-12-07') // lunes 0:00 en Colombia
  })
  it('limita la semana de lunes a lunes (UTC−5)', () => {
    const l = limitesSemana('2026-11-30')
    expect(l.desde.toISOString()).toBe('2026-11-30T05:00:00.000Z')
    expect(l.hasta.toISOString()).toBe('2026-12-07T05:00:00.000Z')
  })
})

describe('zonas y resultados', () => {
  it('suben y bajan hasta 5 en un grupo completo', () => {
    expect(zonas(20, 2)).toEqual({ suben: 5, bajan: 5 })
    expect(zonas(20, 0)).toEqual({ suben: 5, bajan: 0 })
    expect(zonas(20, 4)).toEqual({ suben: 0, bajan: 5 })
  })
  it('en grupos pequeños la zona es la cuarta parte', () => {
    expect(zonas(8, 1)).toEqual({ suben: 2, bajan: 2 })
    expect(zonas(2, 1)).toEqual({ suben: 1, bajan: 0 })
    expect(zonas(1, 1)).toEqual({ suben: 1, bajan: 0 })
  })
  it('asigna el resultado según el puesto y los puntos', () => {
    expect(resultado(1, 20, 1, 100)).toBe('sube')
    expect(resultado(10, 20, 1, 50)).toBe('queda')
    expect(resultado(18, 20, 1, 10)).toBe('baja')
    expect(resultado(18, 20, 0, 10)).toBe('queda') // de Bronce no se baja
    expect(resultado(1, 20, 1, 0)).toBe('baja') // sin puntos no se sube y se baja
  })
  it('calcula la siguiente liga sin salirse de los límites', () => {
    expect(siguienteLiga(0, 'baja')).toBe(0)
    expect(siguienteLiga(4, 'sube')).toBe(4)
    expect(siguienteLiga(2, 'sube')).toBe(3)
    expect(siguienteLiga(2, null)).toBe(2)
  })
})

describe('clasificar', () => {
  it('ordena por puntos y desempata por quien llegó primero', () => {
    const r = clasificar([
      { id: 'a', puntos: 10, alcanzado: new Date('2026-12-01T10:00:00Z') },
      { id: 'b', puntos: 30, alcanzado: new Date('2026-12-02T10:00:00Z') },
      { id: 'c', puntos: 10, alcanzado: new Date('2026-12-01T09:00:00Z') },
      { id: 'd', puntos: 0, alcanzado: null },
    ])
    expect(r.map((x) => `${x.id}${x.puesto}`)).toEqual(['b1', 'c2', 'a3', 'd4'])
  })
})

describe('tiempoRestante', () => {
  it('formatea días, horas y minutos', () => {
    expect(tiempoRestante((2 * 24 + 5) * 3_600_000)).toBe('2 d 5 h')
    expect(tiempoRestante(3 * 3_600_000 + 20 * 60_000)).toBe('3 h 20 min')
  })
})
