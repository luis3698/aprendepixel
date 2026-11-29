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

/** "Colegio San José" → "colegio san jose" (sin tildes, minúsculas) para búsqueda y deduplicación. */
export const normalizeName = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
