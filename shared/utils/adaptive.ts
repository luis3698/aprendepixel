/**
 * Práctica adaptativa: nivel estimado por área en una escala de 1 a 5 (igual que la dificultad de las preguntas).
 * Modelo tipo Elo: acertar una pregunta difícil sube mucho; fallar una fácil baja mucho.
 */
export const ADAPTIVE_MIN = 1
export const ADAPTIVE_MAX = 5
export const ADAPTIVE_START = 2
export const ADAPTIVE_SESSION_SIZE = 10

/** Probabilidad esperada de acertar según el nivel y la dificultad. */
export function expectedScore(rating: number, difficulty: number) {
  return 1 / (1 + Math.exp(-1.4 * (rating - difficulty)))
}

/**
 * Nuevo nivel tras responder. El paso es mayor al principio (pocas respuestas) para ubicarse rápido.
 */
export function updateRating(rating: number, difficulty: number, correct: boolean, answered: number) {
  const k = answered < 10 ? 0.6 : answered < 40 ? 0.4 : 0.25
  const next = rating + k * ((correct ? 1 : 0) - expectedScore(rating, difficulty))
  return Math.round(Math.min(ADAPTIVE_MAX, Math.max(ADAPTIVE_MIN, next)) * 100) / 100
}

/** Dificultad ideal para la siguiente pregunta: un poco por encima del nivel (zona de reto). */
export function targetDifficulty(rating: number) {
  return Math.min(ADAPTIVE_MAX, Math.max(ADAPTIVE_MIN, Math.round(rating + 0.3)))
}

/** Nombre amable del nivel para mostrar al estudiante. */
export function adaptiveLevel(rating: number) {
  if (rating < 1.75) return 'Explorando'
  if (rating < 2.5) return 'En camino'
  if (rating < 3.25) return 'Seguro'
  if (rating < 4.25) return 'Avanzado'
  return 'Experto'
}

/** Porcentaje (0–100) del nivel para barras de progreso. */
export const ratingPct = (rating: number) => Math.round(((rating - ADAPTIVE_MIN) / (ADAPTIVE_MAX - ADAPTIVE_MIN)) * 100)

/**
 * Elige la pregunta: la dificultad más cercana a la meta y, a igualdad, la menos vista.
 * Entre las empatadas decide `random` (inyectable para pruebas).
 */
export function pickQuestion<T extends { difficulty: number; timesSeen: number }>(candidates: T[], target: number, random: () => number = Math.random) {
  if (!candidates.length) return null
  const score = (c: T) => Math.abs(c.difficulty - target) * 10 + Math.min(c.timesSeen, 5)
  const best = Math.min(...candidates.map(score))
  const top = candidates.filter((c) => score(c) === best)
  return top[Math.floor(random() * top.length)] ?? top[0]!
}
