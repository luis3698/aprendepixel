const SMALL_WORDS = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y', 'e', 'en', 'a'])

/** "SAN JOSÉ DE CÚCUTA" → "San José de Cúcuta"; respeta siglas como "D.C." o "I.E.". */
export function toTitle(name: string): string {
  return name
    .toLocaleLowerCase('es-CO')
    .split(/(\s+|-|\(|\/)/)
    .map((w, i) => {
      if (/^([a-zñ]\.)+[a-zñ]?\.?$/.test(w) && w.includes('.')) return w.toUpperCase()
      if (i > 0 && SMALL_WORDS.has(w)) return w
      return w.charAt(0).toLocaleUpperCase('es-CO') + w.slice(1)
    })
    .join('')
}

/**
 * Interpreta números escritos como en Colombia: "68.000" = 68000 (punto de miles), "2,5" = 2.5 (coma decimal).
 * También acepta "68000", "2.5", "1.234.567,8" y espacios. Devuelve null si no es un número.
 * Regla colombiana: la coma SIEMPRE es decimal ("68,000" = 68).
 */
export function parseColombianNumber(input: string): number | null {
  let s = input.trim().replace(/\s+/g, '').replace(/^\$/, '')
  if (!s) return null
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replaceAll('.', '').replace(',', '.') // 1.234.567,8
  else if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.') // 2,5
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/**
 * Términos del glosario que aparecen en un texto (sin importar tildes ni mayúsculas).
 * Acepta el plural simple (+s / +es): "fracciones" encuentra "fracción". Solo palabras completas.
 */
export function findTermsInText<T extends { term: string }>(text: string, terms: T[]): T[] {
  const haystack = ` ${normalizeName(text.replace(/[*_`#>|[\]()]/g, ' '))} `
  return terms.filter((t) => {
    const needle = normalizeName(t.term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`[^a-z0-9]${needle}(?:s|es)?[^a-z0-9]`).test(haystack)
  })
}

/** "Colegio San José" → "colegio san jose" (sin tildes, minúsculas) para búsqueda y deduplicación. */
export const normalizeName = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
