/**
 * Áreas académicas (espejo de la tabla `subject_areas`; se usará la BD cuando exista la API de catálogo).
 * Nombres amigables para primaria y nombres de la prueba Saber 11 para secundaria.
 */
export const AREAS = [
  {
    code: 'lectura',
    nameKids: 'Lectura',
    nameTeen: 'Lectura Crítica',
    color: 'var(--color-area-lectura)',
    world: 'Bosque de las Letras',
    blurb: 'Comprender, interpretar y reflexionar sobre lo que lees.',
  },
  {
    code: 'matematicas',
    nameKids: 'Pensamiento matemático',
    nameTeen: 'Matemáticas',
    color: 'var(--color-area-matematicas)',
    world: 'Cavernas Numéricas',
    blurb: 'Resolver problemas, razonar con números, formas y datos.',
  },
  {
    code: 'sociales',
    nameKids: 'Sociedad',
    nameTeen: 'Sociales y Ciudadanas',
    color: 'var(--color-area-sociales)',
    world: 'Ciudad de los Acuerdos',
    blurb: 'Entender tu territorio, la historia y la convivencia.',
  },
  {
    code: 'ciencias',
    nameKids: 'Ciencias',
    nameTeen: 'Ciencias Naturales',
    color: 'var(--color-area-ciencias)',
    world: 'Laboratorio Selva',
    blurb: 'Explorar la vida, la materia y la energía con preguntas.',
  },
  {
    code: 'ingles',
    nameKids: 'Inglés',
    nameTeen: 'Inglés',
    color: 'var(--color-area-ingles)',
    world: 'Isla Hello',
    blurb: 'Leer, escuchar y comunicarte en inglés paso a paso.',
  },
] as const

export type AreaCode = (typeof AREAS)[number]['code']
