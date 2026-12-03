/**
 * Encuestas de satisfacción: preguntas de recomendación (NPS, 0 a 10), escala (1 a 5) y texto libre.
 * Reglas puras: validación de respuestas y resumen de resultados.
 */

export type TipoPregunta = 'nps' | 'escala' | 'texto'
export type PreguntaEncuesta = { id: string; tipo: TipoPregunta; texto: string; opcional?: boolean }
export type Respuestas = Record<string, number | string>

export const AUDIENCIAS_ENCUESTA = { all: 'Todas las personas', student: 'Estudiantes', teacher: 'Docentes', guardian: 'Acudientes' } as const
export type AudienciaEncuesta = keyof typeof AUDIENCIAS_ENCUESTA

/** Plantilla sugerida al crear una encuesta. */
export const PLANTILLA_ENCUESTA: PreguntaEncuesta[] = [
  { id: 'p1', tipo: 'nps', texto: '¿Qué tan probable es que recomiendes AprendePixel a un amigo o compañero?' },
  { id: 'p2', tipo: 'escala', texto: '¿Qué tan fácil es encontrar lo que necesitas?' },
  { id: 'p3', tipo: 'escala', texto: '¿Qué tanto te ayuda AprendePixel a aprender?' },
  { id: 'p4', tipo: 'texto', texto: '¿Qué mejorarías o qué te gustaría encontrar?', opcional: true },
]

export const MAX_TEXTO_RESPUESTA = 500

/** Valida y limpia las respuestas. Devuelve las respuestas limpias o el mensaje de error. */
export function validarRespuestas(preguntas: PreguntaEncuesta[], r: Record<string, unknown>): { ok: true; respuestas: Respuestas } | { ok: false; error: string } {
  const limpias: Respuestas = {}
  for (const p of preguntas) {
    const v = r[p.id]
    const vacia = v === undefined || v === null || (typeof v === 'string' && !v.trim())
    if (vacia) {
      if (p.opcional) continue
      return { ok: false, error: `Responde: «${p.texto}»` }
    }
    if (p.tipo === 'texto') {
      if (typeof v !== 'string') return { ok: false, error: 'Respuesta de texto inválida.' }
      limpias[p.id] = v.trim().slice(0, MAX_TEXTO_RESPUESTA)
    } else {
      const n = Number(v)
      const [min, max] = p.tipo === 'nps' ? [0, 10] : [1, 5]
      if (!Number.isInteger(n) || n < min || n > max) return { ok: false, error: `Respuesta fuera de rango en «${p.texto}».` }
      limpias[p.id] = n
    }
  }
  return { ok: true, respuestas: limpias }
}

/** Net Promoter Score: % de promotores (9-10) menos % de detractores (0-6). */
export function calcularNps(valores: number[]) {
  const n = valores.length
  const promotores = valores.filter((v) => v >= 9).length
  const detractores = valores.filter((v) => v <= 6).length
  return { n, promotores, pasivos: n - promotores - detractores, detractores, nps: n ? Math.round(((promotores - detractores) / n) * 100) : null }
}

export type ResumenPregunta =
  | { id: string; tipo: 'nps'; texto: string; n: number; nps: number | null; promotores: number; pasivos: number; detractores: number; distribucion: number[] }
  | { id: string; tipo: 'escala'; texto: string; n: number; promedio: number | null; distribucion: number[] }
  | { id: string; tipo: 'texto'; texto: string; n: number; comentarios: string[] }

/** Resultados por pregunta. Los comentarios van del más reciente al más antiguo (las respuestas llegan en ese orden). */
export function resumirEncuesta(preguntas: PreguntaEncuesta[], respuestas: Respuestas[]): ResumenPregunta[] {
  return preguntas.map((p) => {
    const vals = respuestas.map((r) => r[p.id]).filter((v) => v !== undefined)
    if (p.tipo === 'texto') return { id: p.id, tipo: 'texto', texto: p.texto, n: vals.length, comentarios: vals.map(String).slice(0, 100) }
    const nums = vals.map(Number)
    if (p.tipo === 'nps') {
      const distribucion = Array.from({ length: 11 }, (_, i) => nums.filter((v) => v === i).length)
      return { id: p.id, tipo: 'nps', texto: p.texto, distribucion, ...calcularNps(nums) }
    }
    const distribucion = Array.from({ length: 5 }, (_, i) => nums.filter((v) => v === i + 1).length)
    const promedio = nums.length ? Math.round((nums.reduce((s, v) => s + v, 0) / nums.length) * 10) / 10 : null
    return { id: p.id, tipo: 'escala', texto: p.texto, n: nums.length, promedio, distribucion }
  })
}
