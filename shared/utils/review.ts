/**
 * Repaso espaciado (sistema Leitner de 5 cajas).
 * - Una pregunta fallada entra (o vuelve) a la caja 1 y se repasa al día siguiente.
 * - Cada acierto en el repaso la sube una caja y espacia más el siguiente repaso.
 * - En la caja 5, un acierto la da por dominada (sale del repaso).
 */
import { addDays } from './gamification'

export const REVIEW_INTERVALS: Record<number, number> = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 }
export const REVIEW_MAX_BOX = 5
export const REVIEW_SESSION_SIZE = 10

export const REVIEW_RULES = [
  'Las preguntas que respondes mal en prácticas, retos y evaluaciones entran a tu repaso.',
  'Si aciertas en el repaso, la pregunta vuelve más tarde: en 3, 7, 14 y luego 30 días.',
  'Si fallas, vuelve a empezar y la repasas al día siguiente.',
  'Al acertarla 5 veces seguidas en el repaso, ¡la dominaste y sale de la lista!',
]

export type ReviewState = { box: number; dueDate: string; mastered: boolean }

/** Programa la pregunta tras fallarla fuera del repaso (práctica, reto o evaluación). */
export function scheduleAfterMistake(today: string): ReviewState {
  return { box: 1, dueDate: addDays(today, REVIEW_INTERVALS[1]!), mastered: false }
}

/** Siguiente estado tras responder en el repaso. */
export function scheduleAfterReview(box: number, correct: boolean, today: string): ReviewState {
  if (!correct) return { box: 1, dueDate: addDays(today, REVIEW_INTERVALS[1]!), mastered: false }
  if (box >= REVIEW_MAX_BOX) return { box: REVIEW_MAX_BOX, dueDate: today, mastered: true }
  const next = box + 1
  return { box: next, dueDate: addDays(today, REVIEW_INTERVALS[next]!), mastered: false }
}
