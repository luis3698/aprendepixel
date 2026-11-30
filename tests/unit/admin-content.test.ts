import { describe, expect, it } from 'vitest'
import { cleanQuestion, newQuestion, resetForType, slugify, uniqueKey, type EditableQuestion } from '../../app/utils/admin-content'
import { questionSchema } from '../../server/content/schema'

// toRaw es un auto-import de Vue en la app; en la prueba basta con la identidad.
;(globalThis as { toRaw?: <T>(v: T) => T }).toRaw = (v) => v

describe('editor de contenido del panel', () => {
  it('crea identificadores válidos a partir de títulos', () => {
    expect(slugify('Fracciones: Partes de un Todo')).toBe('fracciones-partes-de-un-todo')
    expect(slugify('¿Qué es el ADN?')).toBe('que-es-el-adn')
    expect(slugify('***')).toBe('item')
  })

  it('evita claves repetidas', () => {
    expect(uniqueKey('leccion-1', ['leccion-1', 'leccion-1-2'])).toBe('leccion-1-3')
  })

  it('una pregunta nueva bien completada pasa el esquema de contenido', () => {
    const q = newQuestion([])
    q.stem = '¿Cuánto es 2 + 2?'
    q.explanation = 'Dos más dos es cuatro.'
    q.options![0]!.label = '4'
    q.options![1]!.label = '3'
    q.options![2]!.label = '5'
    expect(questionSchema.safeParse(cleanQuestion(q)).success).toBe(true)
  })

  it('cambiar el tipo deja solo los campos de ese tipo', () => {
    const q: EditableQuestion = newQuestion([])
    resetForType(q, 'numeric')
    expect(q.options).toBeUndefined()
    expect(q.value).toBe(0)
    resetForType(q, 'short_text')
    expect(q.value).toBeUndefined()
    expect(q.accepted).toEqual([''])
  })

  it('limpia campos opcionales vacíos antes de enviar', () => {
    const q = newQuestion([])
    q.hint = '  '
    resetForType(q, 'short_text')
    q.accepted = [' Bogotá ', '', 'bogota']
    const out = cleanQuestion(q)
    expect(out.hint).toBeUndefined()
    expect(out.accepted).toEqual(['Bogotá', 'bogota'])
  })
})
