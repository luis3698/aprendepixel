import type { Widget } from '#shared/utils/widgets'

/** Tipos compartidos de la interfaz de aprendizaje (reflejan las respuestas de la API). */
export type CourseSummary = {
  slug: string
  title: string
  summary: string
  difficulty: number
  estimatedMinutes: number
  isDemo: boolean
  areaCode: string
  areaKids: string
  areaTeen: string
  areaColor: string
  lessonCount: number
  grades: number[]
  progress: { enrolled: boolean; pct: number; completed: boolean } | null
}

export type QuestionType = 'single_choice' | 'multi_choice' | 'true_false' | 'matching' | 'ordering' | 'numeric' | 'short_text'

export type PublicQuestion = {
  id: string
  type: QuestionType
  stemHtml: string
  hintHtml: string | null
  points: number
  options?: { key: string; labelHtml: string }[]
  choices?: string[]
  unit?: string | null
  /** Ejercicio interactivo opcional (recta numérica, fracción, gráfica de barras). */
  widget?: Widget | null
}

export type Solution = {
  options?: string[]
  order?: string[]
  pairs?: Record<string, string>
  value?: number
  text?: string
}

/** Pregunta en la vista de revisión de editores (incluye la respuesta). */
export type EditorQuestion = {
  id: string
  key: string
  type: string
  difficulty: number
  stemHtml: string
  explanationHtml: string
  hintHtml: string | null
  widget: Widget | null
  answer: string[]
  /** Valor correcto de las preguntas numéricas (para dibujarlo en el ejercicio). */
  correctValue: number | null
  openReports: number
}

export type Feedback = { correct: boolean; explanationHtml: string; solution: Solution }

export type Response =
  | { option: string }
  | { options: string[] }
  | { order: string[] }
  | { pairs: Record<string, string> }
  | { value: number }
  | { text: string }
