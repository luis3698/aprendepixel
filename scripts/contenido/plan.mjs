/**
 * Plan de cantidades por grado: la cantidad de actividades y su dificultad aumentan con cada grado.
 * El generador se detiene si un curso no cumple exactamente este plan.
 *
 * modulos · lecciones por módulo · prácticas por lección · preguntas por reto de módulo · preguntas de la evaluación final
 */
export const PLAN = {
  1: { modulos: 3, lecciones: 2, practica: 3, reto: 3, final: 6, minutos: 8 },
  2: { modulos: 3, lecciones: 2, practica: 3, reto: 3, final: 8, minutos: 8 },
  3: { modulos: 3, lecciones: 2, practica: 4, reto: 3, final: 8, minutos: 9 },
  4: { modulos: 4, lecciones: 2, practica: 3, reto: 4, final: 10, minutos: 10 },
  5: { modulos: 4, lecciones: 2, practica: 4, reto: 3, final: 10, minutos: 10 },
  6: { modulos: 4, lecciones: 2, practica: 4, reto: 4, final: 12, minutos: 11 },
  7: { modulos: 4, lecciones: 2, practica: 5, reto: 4, final: 12, minutos: 11 },
  8: { modulos: 5, lecciones: 2, practica: 4, reto: 4, final: 14, minutos: 12 },
  9: { modulos: 5, lecciones: 2, practica: 4, reto: 5, final: 14, minutos: 12 },
  10: { modulos: 5, lecciones: 2, practica: 5, reto: 4, final: 15, minutos: 13 },
  11: { modulos: 5, lecciones: 2, practica: 5, reto: 5, final: 16, minutos: 13 },
}

/** Total de actividades de un curso del grado g. */
export const totalActividades = (g) => {
  const p = PLAN[g]
  return p.modulos * (p.lecciones * p.practica + p.reto) + p.final
}

/** Dificultad base de las actividades (1–5) y dificultad del curso, por grado. */
export const DIFICULTAD_BASE = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 2, 6: 3, 7: 3, 8: 3, 9: 4, 10: 4, 11: 4 }
export const DIFICULTAD_CURSO = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 2, 6: 3, 7: 3, 8: 3, 9: 4, 10: 4, 11: 5 }

export const AREAS = [
  { code: 'lectura', nombre: 'Lectura', comp: 'LC', referente: 'Lenguaje' },
  { code: 'matematicas', nombre: 'Matemáticas', comp: 'MAT', referente: 'Matemáticas' },
  { code: 'sociales', nombre: 'Sociales', comp: 'SC', referente: 'Ciencias Sociales' },
  { code: 'ciencias', nombre: 'Ciencias Naturales', comp: 'CN', referente: 'Ciencias Naturales' },
  { code: 'ingles', nombre: 'Inglés', comp: 'ING', referente: 'Inglés' },
]
