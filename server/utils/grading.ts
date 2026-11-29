import { z } from 'zod'
import { normalizeName } from '../../shared/utils/text'

/**
 * Motor de calificación (funciones puras, sin base de datos → fáciles de probar).
 * Recibe la "clave de respuesta" cargada del servidor y la respuesta del estudiante.
 */

export type QuestionType = 'single_choice' | 'multi_choice' | 'true_false' | 'matching' | 'ordering' | 'numeric' | 'short_text'

export type AnswerKey = {
  type: QuestionType
  options: { key: string; isCorrect: boolean; matchKey: string | null; correctPosition: number | null }[]
  numeric?: { value: number; tolerance: number } | null
  accepted?: string[]
}

/** Forma válida de la respuesta según el tipo de pregunta. */
export const responseSchemas = {
  single_choice: z.object({ option: z.string().max(10) }),
  true_false: z.object({ option: z.enum(['v', 'f']) }),
  multi_choice: z.object({ options: z.array(z.string().max(10)).max(8) }),
  ordering: z.object({ order: z.array(z.string().max(10)).max(8) }),
  matching: z.object({ pairs: z.record(z.string().max(10), z.string().max(255)) }),
  numeric: z.object({ value: z.number().finite() }),
  short_text: z.object({ text: z.string().max(255) }),
} as const

export function parseResponse(type: QuestionType, raw: unknown) {
  const r = responseSchemas[type].safeParse(raw)
  return r.success ? r.data : null
}

/** Normaliza texto libre: sin tildes, minúsculas, sin puntuación final ni espacios repetidos. */
export const normalizeAnswer = (s: string) => normalizeName(s).replace(/[.,;:!?¡¿"']/g, '').trim()

export function grade(key: AnswerKey, raw: unknown): boolean {
  const response = parseResponse(key.type, raw) as any
  if (!response) return false
  const correctKeys = key.options.filter((o) => o.isCorrect).map((o) => o.key)

  switch (key.type) {
    case 'single_choice':
    case 'true_false':
      return correctKeys.length === 1 && response.option === correctKeys[0]
    case 'multi_choice': {
      const chosen = new Set<string>(response.options)
      return chosen.size === correctKeys.length && correctKeys.every((k) => chosen.has(k))
    }
    case 'ordering': {
      const expected = [...key.options].sort((a, b) => (a.correctPosition ?? 0) - (b.correctPosition ?? 0)).map((o) => o.key)
      return response.order.length === expected.length && expected.every((k, i) => response.order[i] === k)
    }
    case 'matching':
      return key.options.length > 0 && key.options.every((o) => response.pairs[o.key] === o.matchKey)
    case 'numeric':
      return !!key.numeric && Math.abs(response.value - key.numeric.value) <= key.numeric.tolerance + 1e-9
    case 'short_text': {
      const given = normalizeAnswer(response.text)
      return given.length > 0 && (key.accepted ?? []).some((a) => normalizeAnswer(a) === given)
    }
  }
}

/** Solución que se muestra DESPUÉS de responder (nunca antes). */
export function solutionFor(key: AnswerKey) {
  switch (key.type) {
    case 'single_choice':
    case 'true_false':
    case 'multi_choice':
      return { options: key.options.filter((o) => o.isCorrect).map((o) => o.key) }
    case 'ordering':
      return { order: [...key.options].sort((a, b) => (a.correctPosition ?? 0) - (b.correctPosition ?? 0)).map((o) => o.key) }
    case 'matching':
      return { pairs: Object.fromEntries(key.options.map((o) => [o.key, o.matchKey])) }
    case 'numeric':
      return { value: key.numeric?.value }
    case 'short_text':
      return { text: key.accepted?.[0] }
  }
}
