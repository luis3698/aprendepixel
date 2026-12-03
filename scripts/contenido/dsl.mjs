/**
 * Formato compacto para escribir actividades. El generador (generar.mjs) las convierte al formato de
 * content/courses/<slug>/course.json (ver server/content/schema.ts) y les asigna clave, dificultad y competencia.
 *
 *   sc('¿Pregunta?', ['correcta', 'distractor', 'distractor'], 'Explicación')   selección única
 *   mc('¿Pregunta?', ['correcta', 'correcta'], ['incorrecta'], 'Explicación')    selección múltiple
 *   tf('Afirmación.', true, 'Explicación')                                       verdadero o falso
 *   num('¿Cuánto…?', 42, 'Explicación', { unit: 'cm', tol: 0 })                  respuesta numérica
 *   short('Escribe…', ['respuesta', 'variante'], 'Explicación')                  respuesta corta
 *   match('Relaciona…', [['izquierda', 'derecha'], …], 'Explicación')           emparejar
 *   ord('Ordena…', ['primero', 'segundo', …], 'Explicación')                    ordenar (en el orden correcto)
 *
 * El último argumento opcional admite { c: 'MAT-2' } (competencia), { d: 3 } (dificultad 1–5) y { hint: '…' }.
 */

const extra = (o = {}) => ({ c: o.c, d: o.d, hint: o.hint })

export const sc = (stem, opts, exp, o) => ({ t: 'sc', stem, opts, exp, ...extra(o) })
export const mc = (stem, ok, bad, exp, o) => ({ t: 'mc', stem, ok, bad, exp, ...extra(o) })
export const tf = (stem, answer, exp, o) => ({ t: 'tf', stem, answer, exp, ...extra(o) })
export const num = (stem, value, exp, o = {}) => ({ t: 'num', stem, value, exp, unit: o.unit, tol: o.tol ?? 0, ...extra(o) })
export const short = (stem, accepted, exp, o) => ({ t: 'short', stem, accepted, exp, ...extra(o) })
export const match = (stem, pairs, exp, o) => ({ t: 'match', stem, pairs, exp, ...extra(o) })
export const ord = (stem, items, exp, o) => ({ t: 'ord', stem, items, exp, ...extra(o) })

/** Aplica opciones comunes (p. ej. la competencia) a una lista de actividades. */
export const conC = (c, items) => items.map((i) => ({ ...i, c: i.c ?? c }))

/**
 * A partir de pares [concepto, dato] crea preguntas de selección única «¿qué dato corresponde a…?»,
 * usando como distractores los datos de los otros pares. `plantilla` recibe el concepto y devuelve el enunciado.
 */
export function deParejas(plantilla, pares, explicar, o) {
  return pares.map(([izq, der], i) => {
    const otros = pares.filter((_, j) => j !== i).map((p) => p[1])
    const distractores = rotar(otros, i).slice(0, 3)
    return sc(plantilla(izq), [der, ...distractores], explicar(izq, der), o)
  })
}

function rotar(lista, n) {
  const k = n % (lista.length || 1)
  return [...lista.slice(k), ...lista.slice(0, k)]
}

/** Generador pseudoaleatorio determinista (siempre produce las mismas actividades). */
export function rng(seed) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    /** Entero entre min y max (incluidos). */
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => {
      const a2 = [...arr]
      for (let i = a2.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1))
        ;[a2[i], a2[j]] = [a2[j], a2[i]]
      }
      return a2
    },
  }
}

/** Número con separador de miles colombiano (1.234.567) y coma decimal. */
export function fmt(n, dec) {
  const s = dec === undefined ? String(Math.round(n * 1e4) / 1e4) : n.toFixed(dec)
  const [ent, frac] = s.split('.')
  const neg = ent.startsWith('-')
  const digits = neg ? ent.slice(1) : ent
  const miles = digits.length > 3 ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : digits
  return (neg ? '−' : '') + miles + (frac ? ',' + frac : '')
}

/** Distractores numéricos cercanos y distintos de la respuesta. */
export function cerca(r, correcto, deltas = [1, -1, 2, 10, -10, 5]) {
  const out = new Set()
  for (const d of r.shuffle(deltas)) {
    const v = correcto + d
    if (v !== correcto && v >= 0) out.add(v)
    if (out.size === 3) break
  }
  let k = 3
  while (out.size < 3) out.add(correcto + k++)
  return [...out]
}
