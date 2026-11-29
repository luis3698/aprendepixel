import { describe, expect, it } from 'vitest'
import { breakdownByArea, breakdownByCompetency, levelLabel, recommendCourses, type AnswerResult } from '../../shared/utils/tests'

const r = (areaCode: string, competencyCode: string, correct: boolean, points = 1): AnswerResult => ({
  areaCode,
  areaName: areaCode,
  competencyCode,
  competencyName: competencyCode,
  correct,
  points,
})

describe('desglose de resultados', () => {
  const answers = [r('lectura', 'LC-1', true), r('lectura', 'LC-2', false), r('matematicas', 'MAT-1', true), r('matematicas', 'MAT-1', true, 2)]

  it('por área suma puntos y calcula porcentaje', () => {
    const b = breakdownByArea(answers)
    expect(b.find((x) => x.code === 'lectura')).toMatchObject({ correct: 1, total: 2, pct: 50 })
    expect(b.find((x) => x.code === 'matematicas')).toMatchObject({ correct: 3, total: 3, pct: 100 })
  })

  it('por competencia', () => {
    expect(breakdownByCompetency(answers).find((x) => x.code === 'MAT-1')).toMatchObject({ correct: 3, total: 3 })
  })

  it('niveles orientativos', () => {
    expect(levelLabel(85).key).toBe('fuerte')
    expect(levelLabel(50).key).toBe('medio')
    expect(levelLabel(49).key).toBe('reforzar')
  })
})

describe('recomendaciones', () => {
  const courses = [
    { slug: 'mat-1-3', title: 'Mat 1-3', areaCode: 'matematicas', grades: [1, 2, 3] },
    { slug: 'mat-4-5', title: 'Mat 4-5', areaCode: 'matematicas', grades: [4, 5] },
    { slug: 'mat-9-11', title: 'Mat 9-11', areaCode: 'matematicas', grades: [9, 10, 11] },
    { slug: 'lec-1-3', title: 'Lec 1-3', areaCode: 'lectura', grades: [1, 2, 3] },
  ]
  const areas = [
    { code: 'lectura', name: 'Lectura', correct: 2, total: 2, pct: 100 },
    { code: 'matematicas', name: 'Matemáticas', correct: 0, total: 2, pct: 0 },
    { code: 'ingles', name: 'Inglés', correct: 1, total: 2, pct: 50 },
  ]

  it('ordena por el área más débil primero y omite áreas sin cursos', () => {
    const rec = recommendCourses(areas, courses, 5)
    expect(rec.map((x) => x.area.code)).toEqual(['matematicas', 'lectura'])
  })

  it('elige el curso que incluye el grado del estudiante', () => {
    expect(recommendCourses(areas, courses, 5)[0]!.course.slug).toBe('mat-4-5')
  })

  it('sin curso del grado, prefiere el inferior más cercano', () => {
    expect(recommendCourses(areas, courses, 7)[0]!.course.slug).toBe('mat-4-5')
  })

  it('acepta un curso que empieza máximo un grado por encima', () => {
    expect(recommendCourses([areas[1]!], [courses[2]!], 8)[0]!.course.slug).toBe('mat-9-11')
  })

  it('nunca recomienda cursos muy por encima del grado (contenido no apto para la edad)', () => {
    expect(recommendCourses([areas[1]!], [courses[2]!], 7)).toEqual([])
    expect(recommendCourses([areas[1]!], [courses[2]!], 1)).toEqual([])
  })
})
