import { z } from 'zod'

/**
 * Ejercicios interactivos: una configuración visual opcional que acompaña a una pregunta.
 * - Con preguntas numéricas, el estudiante responde manipulando la figura (la respuesta sigue siendo un número).
 * - Con otros tipos de pregunta, la figura solo se muestra (p. ej. «¿Qué fracción está sombreada?»).
 * La configuración NUNCA incluye la respuesta: la calificación se hace en el servidor.
 */

/** Recta numérica: el estudiante ubica un punto. */
const numberLine = z.object({
  kind: z.literal('number_line'),
  min: z.number(),
  max: z.number(),
  /** Distancia entre posiciones posibles (p. ej. 0,25 para cuartos). */
  step: z.number().positive(),
  /** Cada cuántas posiciones se escribe una etiqueta (1 = todas). */
  labelEvery: z.number().int().min(1).max(20).default(1),
  /** Mostrar las etiquetas como fracciones (denominador = 1/step). */
  fractions: z.boolean().default(false),
  /** Punto fijo que se muestra (solo en preguntas que no son numéricas). */
  point: z.number().optional(),
})

/** Figura dividida en partes iguales: el estudiante sombrea partes (respuesta = partes sombreadas). */
const fraction = z.object({
  kind: z.literal('fraction'),
  shape: z.enum(['circle', 'bar', 'grid']),
  parts: z.number().int().min(2).max(24),
  /** Partes ya sombreadas (solo en preguntas que no son numéricas). */
  shaded: z.number().int().min(0).optional(),
})

/** Gráfica de barras: se muestra completa, o el estudiante ajusta la barra «ask». */
const barChart = z.object({
  kind: z.literal('bar_chart'),
  title: z.string().max(120).optional(),
  unit: z.string().max(30).optional(),
  max: z.number().positive(),
  step: z.number().positive().default(1),
  bars: z.array(z.object({ label: z.string().min(1).max(40), value: z.number().min(0).optional() })).min(2).max(8),
  /** Índice de la barra que construye el estudiante (su valor NO va en la configuración). */
  ask: z.number().int().min(0).optional(),
})

export const widgetSchema = z.discriminatedUnion('kind', [numberLine, fraction, barChart])
export type Widget = z.infer<typeof widgetSchema>
export type WidgetKind = Widget['kind']

const near = (a: number, b: number) => Math.abs(a - b) < 1e-9
/** ¿v cae en una posición alcanzable (min + k·step)? */
export const onStep = (v: number, min: number, step: number) => near((v - min) / step, Math.round((v - min) / step))

/**
 * Revisa que el ejercicio tenga sentido junto con su pregunta. Devuelve los problemas encontrados.
 * `answer` es el valor correcto si la pregunta es numérica.
 */
export function widgetProblems(w: Widget, questionType: string, answer?: number): string[] {
  const p: string[] = []
  const interactive = questionType === 'numeric'
  switch (w.kind) {
    case 'number_line': {
      if (w.max <= w.min) p.push('number_line: max debe ser mayor que min')
      const positions = (w.max - w.min) / w.step
      if (!near(positions, Math.round(positions))) p.push('number_line: (max - min) debe ser múltiplo de step')
      if (positions > 40) p.push('number_line: demasiadas posiciones (máximo 40)')
      if (w.fractions && !near(1 / w.step, Math.round(1 / w.step))) p.push('number_line: con fracciones, step debe ser 1/n')
      if (interactive && w.point !== undefined) p.push('number_line: una pregunta numérica no puede traer «point» (revelaría la respuesta)')
      if (interactive && answer !== undefined && (answer < w.min || answer > w.max || !onStep(answer, w.min, w.step))) p.push('number_line: la respuesta no es una posición alcanzable')
      if (w.point !== undefined && (w.point < w.min || w.point > w.max)) p.push('number_line: point fuera de la recta')
      break
    }
    case 'fraction':
      if (interactive && w.shaded !== undefined) p.push('fraction: una pregunta numérica no puede traer «shaded»')
      if (!interactive && w.shaded === undefined) p.push('fraction: indica «shaded» para mostrar la figura')
      if (w.shaded !== undefined && w.shaded > w.parts) p.push('fraction: shaded no puede superar parts')
      if (interactive && answer !== undefined && (answer < 0 || answer > w.parts || !Number.isInteger(answer))) p.push('fraction: la respuesta debe ser un número entero de partes')
      break
    case 'bar_chart': {
      if (interactive) {
        if (w.ask === undefined) p.push('bar_chart: una pregunta numérica debe indicar «ask» (la barra que se construye)')
        else if (w.ask >= w.bars.length) p.push('bar_chart: ask fuera de rango')
        else if (w.bars[w.ask]!.value !== undefined) p.push('bar_chart: la barra «ask» no puede traer valor (revelaría la respuesta)')
        if (answer !== undefined && (answer < 0 || answer > w.max || !onStep(answer, 0, w.step))) p.push('bar_chart: la respuesta no es una altura alcanzable')
      } else if (w.ask !== undefined) p.push('bar_chart: «ask» solo se usa en preguntas numéricas')
      w.bars.forEach((b, i) => {
        if (i !== w.ask && b.value === undefined) p.push(`bar_chart: falta el valor de la barra ${b.label}`)
        if (b.value !== undefined && b.value > w.max) p.push(`bar_chart: la barra ${b.label} supera max`)
      })
      break
    }
  }
  return p
}

/** Valor como fracción simplificada («3/4», «1», «5/4») según el denominador base. */
export function asFraction(v: number, den: number) {
  const num = Math.round(v * den)
  const g = gcd(Math.abs(num), den)
  const n = num / g
  const d = den / g
  return d === 1 ? String(n) : `${n}/${d}`
}

function gcd(a: number, b: number): number {
  return b === 0 ? a || 1 : gcd(b, a % b)
}

/** Etiqueta en español de un número de la recta (coma decimal o fracción). */
export function numberLabel(v: number, step: number, fractions: boolean) {
  if (fractions) return asFraction(v, Math.round(1 / step))
  return String(Math.round(v * 1e6) / 1e6).replace('.', ',')
}
