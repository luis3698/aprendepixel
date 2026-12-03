/**
 * Ligas semanales: cada semana (lunes a domingo, hora de Colombia) los estudiantes que suman puntos compiten
 * en un grupo de hasta 20 personas de su misma liga. Al cerrar la semana, los primeros suben de liga y los
 * últimos bajan. Funciones puras: se usan en servidor e interfaz y se prueban con Vitest.
 */
import { addDays, colombiaDate } from './gamification'

export const LIGAS = [
  { tier: 0, nombre: 'Bronce', icono: '🥉' },
  { tier: 1, nombre: 'Plata', icono: '🥈' },
  { tier: 2, nombre: 'Oro', icono: '🥇' },
  { tier: 3, nombre: 'Esmeralda', icono: '💚' },
  { tier: 4, nombre: 'Diamante', icono: '💎' },
] as const

export const LIGA_MAX = LIGAS.length - 1

/** Integrantes máximos de un grupo de liga. */
export const TAMANO_GRUPO = 20
/** Como máximo suben y bajan 5 por grupo (en grupos pequeños, la cuarta parte). */
export const MAX_ZONA = 5

export type ResultadoLiga = 'sube' | 'queda' | 'baja'

export const liga = (tier: number) => LIGAS[Math.min(Math.max(tier, 0), LIGA_MAX)]!

/** Lunes (AAAA-MM-DD, hora de Colombia) de la semana de un instante. */
export function inicioSemana(d: Date = new Date()): string {
  const hoy = colombiaDate(d)
  const dow = new Date(`${hoy}T00:00:00Z`).getUTCDay() || 7 // lunes = 1 … domingo = 7
  return addDays(hoy, 1 - dow)
}

/** Instantes (UTC) de inicio y fin de una semana de Colombia (lunes 00:00 a lunes 00:00, UTC−5). */
export function limitesSemana(lunes: string) {
  const desde = new Date(`${lunes}T05:00:00Z`)
  return { desde, hasta: new Date(desde.getTime() + 7 * 86_400_000) }
}

/** Cuántos suben y cuántos bajan en un grupo de `n` integrantes de la liga `tier`. */
export function zonas(n: number, tier: number) {
  const base = Math.min(MAX_ZONA, Math.max(1, Math.ceil(n / 4)))
  return {
    suben: tier >= LIGA_MAX ? 0 : Math.min(base, n),
    bajan: tier <= 0 || n < 4 ? 0 : Math.min(MAX_ZONA, Math.floor(n / 4)),
  }
}

/**
 * Resultado de cada puesto (1 = primero). Para subir hay que haber sumado puntos;
 * quien no sumó puntos en la semana baja (salvo en Bronce), aunque no esté en la zona de descenso.
 */
export function resultado(puesto: number, n: number, tier: number, puntos: number): ResultadoLiga {
  const z = zonas(n, tier)
  if (puesto <= z.suben && puntos > 0) return 'sube'
  if (tier > 0 && (puesto > n - z.bajan || puntos === 0)) return 'baja'
  return 'queda'
}

export const siguienteLiga = (tier: number, r: ResultadoLiga | null) =>
  Math.min(LIGA_MAX, Math.max(0, tier + (r === 'sube' ? 1 : r === 'baja' ? -1 : 0)))

/** Ordena por puntos (desc.) y, en empate, por quien llegó primero a ese puntaje. Devuelve el puesto de cada uno. */
export function clasificar<T extends { puntos: number; alcanzado: Date | null }>(filas: T[]): (T & { puesto: number })[] {
  return [...filas]
    .sort((a, b) => b.puntos - a.puntos || (a.alcanzado?.getTime() ?? Infinity) - (b.alcanzado?.getTime() ?? Infinity))
    .map((f, i) => ({ ...f, puesto: i + 1 }))
}

/** "2 d 5 h" o "3 h 20 min" para la cuenta regresiva. */
export function tiempoRestante(ms: number) {
  const min = Math.max(0, Math.floor(ms / 60_000))
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  return d ? `${d} d ${h} h` : `${h} h ${min % 60} min`
}
