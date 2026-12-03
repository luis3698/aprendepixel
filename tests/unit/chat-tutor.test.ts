import { describe, expect, it } from 'vitest'
import { CHAT_LIMIT, CHAT_MAX_CHARS, buildTutorMessage, chatHiddenOn, chatRateCheck, pedirExplicacion } from '../../shared/utils/chat-tutor'

describe('chat educativo', () => {
  const page = { path: '/cursos/fracciones/leccion/l1', pageTitle: 'Qué es una fracción', grade: 5, context: { kind: 'lesson' as const, title: 'Qué es una fracción', course: 'Fracciones', text: 'Una fracción representa partes de un todo.' } }

  it('incluye la lección y el grado, y el texto solo cuando se pide', () => {
    const conTexto = buildTutorMessage('¿Qué es el denominador?', page, true)
    expect(conTexto).toContain('Lección «Qué es una fracción» del curso «Fracciones»')
    expect(conTexto).toContain('Grado del estudiante: 5.º')
    expect(conTexto).toContain('partes de un todo')
    expect(buildTutorMessage('Otra', page, false)).not.toContain('partes de un todo')
  })

  it('recorta preguntas demasiado largas', () => {
    const msg = buildTutorMessage('a'.repeat(2000), { ...page, context: null }, false)
    expect(msg.split('Pregunta del estudiante: ')[1]!.length).toBe(CHAT_MAX_CHARS)
  })

  it('limita la cantidad de mensajes en la ventana de tiempo', () => {
    const now = 1_000_000_000
    const lleno = Array.from({ length: CHAT_LIMIT.messages }, (_, i) => now - i * 1000)
    expect(chatRateCheck(lleno, now).allowed).toBe(false)
    expect(chatRateCheck(lleno, now + CHAT_LIMIT.windowMs).allowed).toBe(true)
  })

  it('no aparece durante pruebas con nota', () => {
    expect(chatHiddenOn('/simulacros/saber-11-matematicas')).toBe(true)
    expect(chatHiddenOn('/cursos/fracciones/evaluacion/quiz-1')).toBe(true)
    expect(chatHiddenOn('/diagnostico')).toBe(true)
    expect(chatHiddenOn('/simulacros')).toBe(false)
    expect(chatHiddenOn('/cursos/fracciones/leccion/l1')).toBe(false)
  })
})

describe('pedirExplicacion', () => {
  it('pide otra explicación del tema con el estilo elegido', () => {
    const m = pedirExplicacion('pasos', 'Las fracciones')
    expect(m).toContain('«Las fracciones»')
    expect(m).toContain('paso a paso')
  })
  it('para una pregunta fallada pide el concepto sin la respuesta y respeta el límite', () => {
    const m = pedirExplicacion('ejemplo', 'x', 'a'.repeat(1000))
    expect(m).toContain('sin darme la respuesta')
    expect(m.length).toBeLessThanOrEqual(CHAT_MAX_CHARS)
  })
})
