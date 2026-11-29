import { describe, expect, it } from 'vitest'
import { asFraction, numberLabel, widgetProblems, widgetSchema } from '../../shared/utils/widgets'
import { questionSchema } from '../../server/content/schema'

const line = widgetSchema.parse({ kind: 'number_line', min: 0, max: 2, step: 0.25, fractions: true })

describe('ejercicios interactivos', () => {
  it('la recta acepta respuestas alcanzables y rechaza las que no lo son', () => {
    expect(widgetProblems(line, 'numeric', 0.75)).toEqual([])
    expect(widgetProblems(line, 'numeric', 0.8).join()).toMatch(/alcanzable/)
    expect(widgetProblems(line, 'numeric', 3).join()).toMatch(/alcanzable/)
  })

  it('una pregunta numérica nunca trae la respuesta en la figura', () => {
    expect(widgetProblems({ ...line, point: 0.75 }, 'numeric', 0.75).join()).toMatch(/revelaría/)
    expect(widgetProblems({ kind: 'fraction', shape: 'circle', parts: 8, shaded: 3 }, 'numeric', 3).join()).toMatch(/shaded/)
    const chart = widgetSchema.parse({ kind: 'bar_chart', max: 10, bars: [{ label: 'A', value: 2 }, { label: 'B', value: 8 }], ask: 1 })
    expect(widgetProblems(chart, 'numeric', 8).join()).toMatch(/revelaría/)
  })

  it('la gráfica de solo lectura necesita todos los valores', () => {
    const chart = widgetSchema.parse({ kind: 'bar_chart', max: 10, bars: [{ label: 'A', value: 2 }, { label: 'B' }] })
    expect(widgetProblems(chart, 'single_choice').join()).toMatch(/falta el valor/)
  })

  it('las fracciones con figura exigen partes enteras', () => {
    const f = widgetSchema.parse({ kind: 'fraction', shape: 'grid', parts: 12 })
    expect(widgetProblems(f, 'numeric', 9)).toEqual([])
    expect(widgetProblems(f, 'numeric', 9.5).length).toBeGreaterThan(0)
    expect(widgetProblems(f, 'numeric', 13).length).toBeGreaterThan(0)
  })

  it('el esquema de contenido rechaza ejercicios incoherentes', () => {
    const base = { key: 'x', type: 'numeric', stem: 'Ubica', explanation: 'Así', difficulty: 1 }
    expect(questionSchema.safeParse({ ...base, value: 0.75, widget: { kind: 'number_line', min: 0, max: 1, step: 0.25 } }).success).toBe(true)
    expect(questionSchema.safeParse({ ...base, value: 0.7, widget: { kind: 'number_line', min: 0, max: 1, step: 0.25 } }).success).toBe(false)
  })

  it('muestra etiquetas en español', () => {
    expect(asFraction(0.75, 4)).toBe('3/4')
    expect(asFraction(0.5, 4)).toBe('1/2')
    expect(asFraction(1, 4)).toBe('1')
    expect(numberLabel(1.5, 0.5, false)).toBe('1,5')
    expect(numberLabel(1.25, 0.25, true)).toBe('5/4')
  })
})
