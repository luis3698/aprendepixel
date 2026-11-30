import { describe, expect, it } from 'vitest'
import { moderateText } from '../../shared/utils/moderation'

describe('moderación del foro', () => {
  it('permite preguntas normales sobre los cursos', () => {
    for (const t of [
      '¿Por qué 3/4 es mayor que 2/4?',
      'No entiendo la fotosíntesis, ¿alguien me explica con un ejemplo?',
      'En la lección 2 dice que el denominador es 5, pero en la práctica sale 6.',
      'Hipótesis: la planta crece más con luz.',
      'El año 1991 fue la Constitución.',
    ]) {
      expect(moderateText(t)).toEqual({ ok: true })
    }
  })

  it('bloquea groserías, también disfrazadas', () => {
    for (const t of ['eres un idiota', 'qué p3rr4', 'h.p', 'malparidooo', 'GONORREA']) {
      expect(moderateText(t)).toMatchObject({ ok: false, reason: 'language' })
    }
  })

  it('bloquea datos personales y redes sociales', () => {
    for (const t of [
      'escríbeme al 300 123 4567',
      'mi correo es ana@gmail.com',
      'mira www.ejemplo.com',
      'pásame tu wasap',
      'sígueme en insta',
      'entra a juegos.co',
      // Trucos para saltar el filtro.
      'mi número: ３００１２３４５６７',
      'llama al ٣٠٠١٢٣٤٥٦٧',
      'tres cero cero uno dos tres cuatro cinco',
      'ana arroba correo punto com',
      'ana (at) correo.co',
      '(300) 123-45-67',
    ]) {
      expect(moderateText(t)).toMatchObject({ ok: false, reason: 'personal' })
    }
  })
})
