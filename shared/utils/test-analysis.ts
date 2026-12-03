/**
 * Análisis de un simulacro entregado: tiempo por pregunta, preguntas con dudas (respuesta cambiada),
 * comparación con el intento anterior y competencias que conviene repasar.
 * El tiempo es aproximado: se atribuye a cada pregunta el tiempo transcurrido desde la interacción anterior.
 */

export type PreguntaAnalisis = {
  n: number
  correct: boolean
  answered: boolean
  ms: number | null
  changes: number | null
  competency: string | null
  competencyName: string | null
}

export type CompetenciaPct = { code: string; name: string; pct: number }

export type AnalisisSimulacro = {
  promedioMs: number | null
  lentas: { n: number; ms: number; correct: boolean }[]
  dudas: { n: number; changes: number; correct: boolean }[]
  dudasAcertadas: number
  sinResponder: number
  comparacion: { pctAntes: number; pctAhora: number; delta: number; competencias: { code: string; name: string; antes: number; ahora: number; delta: number }[] } | null
  repasar: { code: string; name: string; errores: number }[]
}

/** Una pregunta se considera "con dudas" si se cambió la respuesta al menos 2 veces (la primera elección no cuenta). */
export const CAMBIOS_DUDA = 2

export function analizarSimulacro(
  preguntas: PreguntaAnalisis[],
  actual: { pct: number; competencias: CompetenciaPct[] },
  anterior: { pct: number; competencias: CompetenciaPct[] } | null,
): AnalisisSimulacro {
  const conTiempo = preguntas.filter((p) => p.answered && p.ms !== null && p.ms > 0)
  const promedioMs = conTiempo.length ? Math.round(conTiempo.reduce((s, p) => s + p.ms!, 0) / conTiempo.length) : null
  const lentas = [...conTiempo]
    .sort((a, b) => b.ms! - a.ms! || a.n - b.n)
    .slice(0, 5)
    .map((p) => ({ n: p.n, ms: p.ms!, correct: p.correct }))
  const dudas = preguntas.filter((p) => (p.changes ?? 0) >= CAMBIOS_DUDA).map((p) => ({ n: p.n, changes: p.changes!, correct: p.correct }))

  const errores = new Map<string, { name: string; errores: number }>()
  for (const p of preguntas) {
    if (p.correct || !p.competency) continue
    const e = errores.get(p.competency) ?? { name: p.competencyName ?? p.competency, errores: 0 }
    e.errores++
    errores.set(p.competency, e)
  }
  const repasar = [...errores.entries()]
    .map(([code, e]) => ({ code, ...e }))
    .sort((a, b) => b.errores - a.errores || a.code.localeCompare(b.code))
    .slice(0, 3)

  const comparacion = anterior
    ? {
        pctAntes: anterior.pct,
        pctAhora: actual.pct,
        delta: actual.pct - anterior.pct,
        competencias: actual.competencias
          .map((c) => {
            const a = anterior.competencias.find((x) => x.code === c.code)
            return a ? { code: c.code, name: c.name, antes: a.pct, ahora: c.pct, delta: c.pct - a.pct } : null
          })
          .filter((x): x is NonNullable<typeof x> => !!x),
      }
    : null

  return {
    promedioMs,
    lentas,
    dudas,
    dudasAcertadas: dudas.filter((d) => d.correct).length,
    sinResponder: preguntas.filter((p) => !p.answered).length,
    comparacion,
    repasar,
  }
}

/** "1 min 05 s" o "42 s". */
export function duracionCorta(ms: number) {
  const s = Math.round(ms / 1000)
  return s >= 60 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s` : `${s} s`
}
