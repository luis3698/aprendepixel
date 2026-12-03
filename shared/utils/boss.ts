/**
 * Jefe final del módulo: el reto del módulo (y la evaluación final) se presenta como una batalla contra un jefe.
 * La calificación no cambia: se sigue entregando todo al final y el servidor califica. Al entregar se repite la
 * batalla pregunta por pregunta: cada acierto le quita vida al jefe y cada error te quita un corazón.
 * El jefe tiene tanta vida como aciertos se necesitan para aprobar, y tú tantos corazones como errores puedes
 * permitirte más uno; así, vencer al jefe equivale a aprobar.
 */

export type Jefe = { id: string; nombre: string; frase: string; map: string[]; palette: Record<string, string> }

export const JEFES: Jefe[] = [
  {
    id: 'golem',
    nombre: 'Gólem de Piedra',
    frase: 'Mis rocas son tan duras como tus dudas.',
    map: ['....aaaa....', '...abbbba...', '..abcbbcba..', '..abbbbbba..', '.aabddddbaa.', 'abbbbbbbbbba', 'ab.abbbba.ba', 'ab.abbbba.ba', '...abbbba...', '...ab..ba...', '..aab..baa..', '..aaa..aaa..'],
    palette: { a: '#4b5563', b: '#9ca3af', c: '#f87171', d: '#1f2937' },
  },
  {
    id: 'dragon',
    nombre: 'Dragón de las Cifras',
    frase: '¡Ningún número escapa de mi fuego!',
    map: ['a.........a.', 'aa..bbbb..aa', '.abbbbbbbba.', '..bcbbbbcb..', '..bbbbbbbb..', '...bddddb...', '..bbbbbbbb..', '.bbebbbbebb.', 'bb.bbbbbb.bb', '...bb..bb...', '..ffb..bff..', '............'],
    palette: { a: '#7c3aed', b: '#22c55e', c: '#facc15', d: '#ef4444', e: '#16a34a', f: '#15803d' },
  },
  {
    id: 'kraken',
    nombre: 'Kraken del Caribe',
    frase: 'Te hundiré en un mar de preguntas.',
    map: ['...aaaaaa...', '..aaaaaaaa..', '.aabaaaabaa.', '.aacaaaacaa.', '.aaaaaaaaaa.', '..aaddddaa..', '..aaaaaaaa..', '.a.a.aa.a.a.', 'a..a.aa.a..a', 'a.a..aa..a.a', '.a..a..a..a.', '............'],
    palette: { a: '#db2777', b: '#ffffff', c: '#111827', d: '#831843' },
  },
  {
    id: 'robot',
    nombre: 'Robot Olvidón',
    frase: 'Borraré todo lo que aprendiste. ¿O no?',
    map: ['.....a......', '....aaa.....', '..bbbbbbbb..', '..bccbbccb..', '..bccbbccb..', '..bbbbbbbb..', '..bdddddbb..', '...bbbbbb...', '.ebbbbbbbbe.', '.e.bbbbbb.e.', '...bb..bb...', '..fff..fff..'],
    palette: { a: '#f59e0b', b: '#60a5fa', c: '#fde047', d: '#1e3a8a', e: '#93c5fd', f: '#334155' },
  },
  {
    id: 'sombra',
    nombre: 'Sombra del Desorden',
    frase: 'En el caos nadie encuentra la respuesta...',
    map: ['...aaaaaa...', '..aaaaaaaa..', '.aaaaaaaaaa.', '.aabbaabbaa.', '.aabbaabbaa.', '.aaaaaaaaaa.', '.aaacccccaa.', '.aaaaaaaaaa.', '.aaaaaaaaaa.', '.aaaaaaaaaa.', '.a.aa.aa.a..', '............'],
    palette: { a: '#4c1d95', b: '#a3e635', c: '#a78bfa' },
  },
  {
    id: 'jaguar',
    nombre: 'Jaguar Guardián',
    frase: 'Solo quien estudia pasa por mi selva.',
    map: ['.a........a.', '.aa......aa.', '.abbbbbbbba.', '.bbcbbbbcbb.', '.bbbbddbbbb.', '..bbbeebbb..', '..bbbbbbbb..', '.bfbbfbbfbb.', 'bbbbbbbbbbbb', 'b.bfbbbbfb.b', '..bb....bb..', '..aa....aa..'],
    palette: { a: '#78350f', b: '#f59e0b', c: '#16a34a', d: '#111827', e: '#fca5a5', f: '#92400e' },
  },
]

/** Jefe de un módulo: siempre el mismo para la misma evaluación. La evaluación final usa el más fuerte. */
export function jefePara(clave: string, final = false): Jefe {
  if (final) return JEFES.find((j) => j.id === 'dragon')!
  let h = 0
  for (const ch of clave) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return JEFES[h % JEFES.length]!
}

/** Vida del jefe (aciertos necesarios para aprobar) y corazones del estudiante. */
export function reglasBatalla(total: number, aprobarPct: number) {
  const vidaJefe = Math.max(1, Math.ceil((total * aprobarPct) / 100))
  return { vidaJefe, corazones: total - vidaJefe + 1 }
}

export type Turno = { pregunta: number; acierto: boolean; vidaJefe: number; corazones: number }

/**
 * Repite la batalla con los resultados en orden. Se detiene cuando alguno cae.
 * `ganada` sigue el resultado oficial (`aprobado`) por si la calificación tiene preguntas con distinto puntaje.
 */
export function simularBatalla(aciertos: boolean[], aprobarPct: number, aprobado: boolean) {
  const r = reglasBatalla(aciertos.length, aprobarPct)
  let vida = r.vidaJefe
  let corazones = r.corazones
  const turnos: Turno[] = []
  for (const [i, ok] of aciertos.entries()) {
    if (ok) vida = Math.max(0, vida - 1)
    else corazones = Math.max(0, corazones - 1)
    turnos.push({ pregunta: i + 1, acierto: ok, vidaJefe: vida, corazones })
    if (vida === 0 || corazones === 0) break
  }
  return { ...r, turnos, ganada: aprobado }
}
