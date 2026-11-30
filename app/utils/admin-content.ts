/**
 * Ayudas del editor de contenido del sitio de administración (formato JSON de content/).
 */
export type QType = 'single_choice' | 'multi_choice' | 'true_false' | 'matching' | 'ordering' | 'numeric' | 'short_text'

export type EditableQuestion = {
  key: string
  type: QType
  stem: string
  explanation: string
  hint?: string
  difficulty: number
  competency?: string
  points?: number
  widget?: unknown
  options?: { key: string; label: string; correct?: boolean }[]
  answer?: boolean
  pairs?: { key: string; left: string; right: string }[]
  items?: { key: string; label: string }[]
  value?: number
  tolerance?: number
  unit?: string
  accepted?: string[]
}

export const QUESTION_TYPES: { value: QType; label: string }[] = [
  { value: 'single_choice', label: 'Selección única' },
  { value: 'multi_choice', label: 'Selección múltiple' },
  { value: 'true_false', label: 'Verdadero o falso' },
  { value: 'numeric', label: 'Respuesta numérica' },
  { value: 'short_text', label: 'Respuesta corta' },
  { value: 'matching', label: 'Emparejar' },
  { value: 'ordering', label: 'Ordenar' },
]

export const AREA_OPTIONS = [
  { value: 'lectura', label: 'Lectura Crítica' },
  { value: 'matematicas', label: 'Matemáticas' },
  { value: 'sociales', label: 'Sociales y Ciudadanas' },
  { value: 'ciencias', label: 'Ciencias Naturales' },
  { value: 'ingles', label: 'Inglés' },
]

/** Clave válida a partir de un texto: minúsculas, sin tildes, con guiones. */
export function slugify(text: string, max = 58) {
  return (
    text
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, max)
      .replace(/-+$/, '') || 'item'
  )
}

/** Clave única dentro de una lista (agrega -2, -3…). */
export function uniqueKey(base: string, taken: string[]) {
  let key = slugify(base)
  let i = 2
  while (taken.includes(key)) key = `${slugify(base, 54)}-${i++}`
  return key
}

/** Campos propios de cada tipo de pregunta, con valores iniciales. */
export function resetForType(q: EditableQuestion, type: QType) {
  delete q.options
  delete q.answer
  delete q.pairs
  delete q.items
  delete q.value
  delete q.tolerance
  delete q.unit
  delete q.accepted
  q.type = type
  if (type === 'single_choice' || type === 'multi_choice') {
    q.options = [
      { key: 'a', label: '', correct: true },
      { key: 'b', label: '', correct: false },
      { key: 'c', label: '', correct: false },
    ]
  } else if (type === 'true_false') q.answer = true
  else if (type === 'matching') {
    q.pairs = [
      { key: 'a', left: '', right: '' },
      { key: 'b', left: '', right: '' },
    ]
  } else if (type === 'ordering') {
    q.items = [
      { key: 'a', label: '' },
      { key: 'b', label: '' },
      { key: 'c', label: '' },
    ]
  } else if (type === 'numeric') {
    q.value = 0
    q.tolerance = 0
  } else if (type === 'short_text') q.accepted = ['']
}

export function newQuestion(taken: string[], competency?: string): EditableQuestion {
  const q: EditableQuestion = { key: uniqueKey(`p-${taken.length + 1}`, taken), type: 'single_choice', stem: '', explanation: '', difficulty: 2, points: 1 }
  if (competency) q.competency = competency
  resetForType(q, 'single_choice')
  return q
}

/** Siguiente letra libre para una opción. */
export const nextOptionKey = (keys: string[]) => 'abcdefghijklmnopqrstuvwxyz'.split('').find((k) => !keys.includes(k)) ?? `o${keys.length + 1}`

/** Mueve un elemento de una lista (arriba/abajo). */
export function moveItem<T>(list: T[], i: number, dir: -1 | 1) {
  const j = i + dir
  if (j < 0 || j >= list.length) return
  ;[list[i], list[j]] = [list[j]!, list[i]!]
}

/** Quita campos vacíos opcionales antes de enviar (el servidor valida con el esquema de content/). */
export function cleanQuestion(q: EditableQuestion): EditableQuestion {
  const out = structuredClone(toRaw(q)) as EditableQuestion
  if (!out.hint?.trim()) delete out.hint
  if (!out.competency) delete out.competency
  if (!out.unit?.trim()) delete out.unit
  if (out.widget === null || out.widget === '') delete out.widget
  if (out.accepted) out.accepted = out.accepted.map((a) => a.trim()).filter(Boolean)
  return out
}
