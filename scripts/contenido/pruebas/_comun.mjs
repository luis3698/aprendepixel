/**
 * Ayudas para armar los simulacros de Saber 11.
 * - reusar(): toma preguntas de los simulacros anteriores (scripts/contenido/pruebas/anteriores) y les quita la
 *   numeración vieja y conservan su clave (en los simulacros por área, que mantienen su clave, el historial sigue asociado).
 * - bloque(): varias preguntas que comparten un texto; el generador numera el encabezado.
 * - conClaves(): pone claves estables a una lista de actividades.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const AQUI = dirname(fileURLToPath(import.meta.url))

const limpiar = (stem) =>
  stem
    .replace(/^\*\*(Responda|Read)[^\n]*\*\*\s*/, '')
    .replace(/\*\*\d+\.\*\*\s*/g, '')
    .trim()

/** Preguntas de un simulacro anterior, en el orden pedido. `grupos` indica bloques: { clave: tamaño }. */
export function reusar(archivo, claves, grupos = {}) {
  const t = JSON.parse(readFileSync(join(AQUI, 'anteriores', `${archivo}.json`), 'utf8'))
  return claves.map((k) => {
    const q = t.questions.find((x) => x.key === k)
    if (!q) throw new Error(`No existe la pregunta ${k} en ${archivo}`)
    return { ...q, stem: limpiar(q.stem), ...(grupos[k] ? { grupo: grupos[k] } : {}) }
  })
}

/** Bloque de preguntas sobre un mismo texto: el texto va en la primera y el generador numera el encabezado. */
export function bloque(contexto, items) {
  const [primera, ...resto] = items
  return [{ ...primera, stem: `${contexto.trim()}\n\n${primera.stem}`, grupo: items.length }, ...resto]
}

/** Pone claves «prefijo-1», «prefijo-2»… a las actividades que no tengan. */
export function conClaves(prefijo, items) {
  return items.map((it, i) => (it.key ? it : { ...it, key: `${prefijo}-${String(i + 1).padStart(2, '0')}` }))
}

/** Duración aproximada del examen real: 4 h 30 min para unas 120–134 preguntas (≈ 2,2 min por pregunta). */
export const minutosPara = (preguntas) => Math.ceil((preguntas * 2.2) / 5) * 5
