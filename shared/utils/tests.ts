/**
 * Resultados de pruebas independientes (diagnóstico y simulacros): desglose por área y competencia,
 * y recomendaciones de cursos. Funciones puras (se prueban con Vitest).
 */

export type AnswerResult = { areaCode: string; areaName: string; competencyCode: string; competencyName: string; correct: boolean; points: number }

export type Breakdown = { code: string; name: string; correct: number; total: number; pct: number }

function group(results: AnswerResult[], key: (r: AnswerResult) => [string, string]): Breakdown[] {
  const map = new Map<string, Breakdown>()
  for (const r of results) {
    const [code, name] = key(r)
    const b = map.get(code) ?? { code, name, correct: 0, total: 0, pct: 0 }
    b.total += r.points
    if (r.correct) b.correct += r.points
    map.set(code, b)
  }
  return [...map.values()].map((b) => ({ ...b, pct: b.total ? Math.round((b.correct / b.total) * 100) : 0 }))
}

export const breakdownByArea = (r: AnswerResult[]) => group(r, (x) => [x.areaCode, x.areaName])
export const breakdownByCompetency = (r: AnswerResult[]) => group(r, (x) => [x.competencyCode, x.competencyName])

/** Nivel orientativo por área (no equivale a niveles de desempeño del ICFES). */
export function levelLabel(pct: number) {
  if (pct >= 80) return { key: 'fuerte', label: 'Fortaleza' }
  if (pct >= 50) return { key: 'medio', label: 'En camino' }
  return { key: 'reforzar', label: 'Para reforzar' }
}

export type CourseOption = { slug: string; title: string; areaCode: string; grades: number[] }

/** Un curso puede empezar como máximo un grado por encima del grado del estudiante. */
export const MAX_GRADES_ABOVE = 1

/**
 * Recomienda un curso por área, empezando por las áreas con menor resultado.
 * Para cada área elige el curso que incluye el grado del estudiante; si no hay, el de grados más cercanos
 * (prefiriendo los inferiores, para reforzar bases). Nunca recomienda cursos que empiecen más de
 * MAX_GRADES_ABOVE grados por encima (contenido no apto para la edad). Las áreas sin curso adecuado se omiten.
 */
export function recommendCourses(areas: Breakdown[], courses: CourseOption[], grade: number | null) {
  const g = grade ?? 6
  const suitable = (c: CourseOption) => c.grades.length > 0 && Math.min(...c.grades) <= g + MAX_GRADES_ABOVE
  const distance = (c: CourseOption) => {
    if (c.grades.includes(g)) return 0
    const max = Math.max(...c.grades)
    const min = Math.min(...c.grades)
    return max < g ? g - max : (min - g) + 0.5 // por encima del grado pesa un poco más
  }
  return [...areas]
    .sort((a, b) => a.pct - b.pct || a.name.localeCompare(b.name))
    .map((area) => {
      const options = courses.filter((c) => c.areaCode === area.code && suitable(c)).sort((a, b) => distance(a) - distance(b))
      return options[0] ? { area, course: options[0], level: levelLabel(area.pct) } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
}
