import { describe, expect, it } from 'vitest'
import { alertaReciente, detectarAlertas, rachaFinal, sugerenciaConversacion, textoResumen } from '../../shared/utils/alerts'

const sinDatos = { correct: 0, total: 0 }

describe('rachaFinal', () => {
  it('cuenta los días consecutivos al final', () => {
    expect(rachaFinal(['2026-11-01', '2026-11-03', '2026-11-04', '2026-11-05'])).toBe(3)
    expect(rachaFinal([])).toBe(0)
  })
})

describe('detectarAlertas', () => {
  it('avisa inactividad desde 5 días', () => {
    expect(detectarAlertas({ hoy: '2026-11-10', dias: ['2026-11-05'], reciente: sinDatos, previo: sinDatos })).toEqual([{ tipo: 'inactividad', mensaje: 'Lleva 5 días sin estudiar.' }])
    expect(detectarAlertas({ hoy: '2026-11-09', dias: ['2026-11-05'], reciente: sinDatos, previo: sinDatos })).toEqual([])
  })
  it('no avisa a quien nunca ha estudiado', () => {
    expect(detectarAlertas({ hoy: '2026-11-10', dias: [], reciente: sinDatos, previo: sinDatos })).toEqual([])
  })
  it('avisa la racha perdida (3+ días) entre 2 y 4 días sin estudiar', () => {
    const dias = ['2026-11-04', '2026-11-05', '2026-11-06']
    expect(detectarAlertas({ hoy: '2026-11-08', dias, reciente: sinDatos, previo: sinDatos }).map((a) => a.tipo)).toEqual(['racha'])
    expect(detectarAlertas({ hoy: '2026-11-07', dias, reciente: sinDatos, previo: sinDatos })).toEqual([])
    expect(detectarAlertas({ hoy: '2026-11-08', dias: ['2026-11-05', '2026-11-06'], reciente: sinDatos, previo: sinDatos })).toEqual([])
  })
  it('avisa una caída de 15+ puntos en aciertos con datos suficientes', () => {
    const hoy = '2026-11-10'
    const dias = [hoy]
    expect(detectarAlertas({ hoy, dias, reciente: { correct: 5, total: 10 }, previo: { correct: 16, total: 20 } }).map((a) => a.tipo)).toEqual(['desempeno'])
    expect(detectarAlertas({ hoy, dias, reciente: { correct: 7, total: 10 }, previo: { correct: 16, total: 20 } })).toEqual([])
    expect(detectarAlertas({ hoy, dias, reciente: { correct: 1, total: 5 }, previo: { correct: 16, total: 20 } })).toEqual([])
  })
})

describe('alertaReciente', () => {
  const ahora = new Date('2026-11-10T12:00:00Z')
  it('respeta una semana entre avisos', () => {
    expect(alertaReciente(null, ahora)).toBe(false)
    expect(alertaReciente(new Date('2026-11-05T12:00:00Z'), ahora)).toBe(true)
    expect(alertaReciente(new Date('2026-11-03T11:00:00Z'), ahora)).toBe(false)
  })
})

describe('resumen semanal', () => {
  it('sugiere según la semana', () => {
    expect(sugerenciaConversacion({ diasEstudiados: 0, lecciones: 0, logros: [], pruebas: [] })).toMatch(/no estudió/)
    expect(sugerenciaConversacion({ diasEstudiados: 2, lecciones: 3, logros: ['Racha de 3'], pruebas: [] })).toMatch(/Celebra/)
    expect(sugerenciaConversacion({ diasEstudiados: 2, lecciones: 3, logros: [], pruebas: [{ titulo: 'Simulacro', pct: 40 }] })).toMatch(/40%/)
    expect(sugerenciaConversacion({ diasEstudiados: 6, lecciones: 9, logros: [], pruebas: [] })).toMatch(/constancia/)
  })
  it('arma el texto de la notificación', () => {
    expect(textoResumen('Ana', { diasEstudiados: 3, lecciones: 1, logros: ['x'], pruebas: [] })).toBe('Ana: 3/7 días · 1 lección · 1 logro.')
  })
})
