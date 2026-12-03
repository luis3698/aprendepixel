/**
 * Dominio por competencia: a partir de aciertos y respuestas de un estudiante en una competencia
 * (prácticas, retos, evaluaciones, simulacros y práctica adaptativa).
 */

/** Mínimo de respuestas para opinar sobre el dominio (con menos, el dato no es confiable). */
export const MIN_RESPUESTAS_DOMINIO = 4

export type NivelDominio = 'sin-datos' | 'bajo' | 'medio' | 'alto'

export type Dominio = { correct: number; total: number }

/** Nivel según el porcentaje de aciertos: bajo < 50 %, medio < 75 %, alto ≥ 75 %. */
export function nivelDominio(d: Dominio | undefined): { pct: number | null; nivel: NivelDominio } {
  if (!d || d.total < MIN_RESPUESTAS_DOMINIO) return { pct: null, nivel: 'sin-datos' }
  const pct = Math.round((d.correct / d.total) * 100)
  return { pct, nivel: pct < 50 ? 'bajo' : pct < 75 ? 'medio' : 'alto' }
}

export const ETIQUETA_DOMINIO: Record<NivelDominio, string> = {
  'sin-datos': 'Sin datos suficientes',
  bajo: 'Por reforzar',
  medio: 'En progreso',
  alto: 'Dominado',
}

/**
 * Competencia más débil con datos suficientes (menor porcentaje; a igual porcentaje, la que tenga más respuestas).
 * Devuelve null si no hay ninguna con datos.
 */
export function competenciaMasDebil(porCompetencia: Record<string, Dominio>): string | null {
  let peor: { code: string; pct: number; total: number } | null = null
  for (const [code, d] of Object.entries(porCompetencia)) {
    const { pct } = nivelDominio(d)
    if (pct === null) continue
    if (!peor || pct < peor.pct || (pct === peor.pct && d.total > peor.total)) peor = { code, pct, total: d.total }
  }
  return peor?.code ?? null
}

/** Suma el dominio de varios estudiantes en una competencia (promedio del grupo ponderado por respuestas). */
export function sumarDominio(lista: (Dominio | undefined)[]): Dominio {
  return lista.reduce<Dominio>((acc, d) => (d ? { correct: acc.correct + d.correct, total: acc.total + d.total } : acc), { correct: 0, total: 0 })
}
