/**
 * Tarjetas de memoria: sesión diaria con las tarjetas que tocan hoy y algunas nuevas, y repaso espaciado
 * con los mismos intervalos del repaso de preguntas (1, 3, 7, 14 y 30 días).
 */
import { scheduleAfterReview, type ReviewState } from './review'

/** Tarjetas por sesión y, de ellas, cuántas nuevas como máximo. */
export const TARJETAS_SESION = 15
export const TARJETAS_NUEVAS = 8

/** Primero las que tocan hoy (las más atrasadas primero, ya vienen ordenadas); luego nuevas hasta completar. */
export function armarSesion<T>(vencidas: T[], nuevas: T[], max = TARJETAS_SESION, maxNuevas = TARJETAS_NUEVAS): T[] {
  const repaso = vencidas.slice(0, max)
  return [...repaso, ...nuevas.slice(0, Math.min(maxNuevas, max - repaso.length))]
}

/** Siguiente estado de una tarjeta (`box` null = es nueva: empieza en la caja 1). */
export function calificarTarjeta(box: number | null, sabia: boolean, hoy: string): ReviewState {
  return scheduleAfterReview(box ?? 1, sabia, hoy)
}

/** Clave pública de una tarjeta (no se exponen ids internos): curso y término normalizado. */
export const claveTarjeta = (courseSlug: string, normalizedTerm: string) => `${courseSlug}|${normalizedTerm}`
