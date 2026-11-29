import { describe, expect, it } from 'vitest'
import { actionsFor, approvalBlocker, checksPass, COURSE_TRANSITIONS } from '../../shared/utils/editorial'
import { answerKeyProblems } from '../../server/utils/grading'

describe('flujo editorial de cursos', () => {
  it('cada estado ofrece solo sus acciones', () => {
    expect(actionsFor('draft').sort()).toEqual(['archive', 'submit'])
    expect(actionsFor('review').sort()).toEqual(['approve', 'request_changes'])
    expect(actionsFor('published').sort()).toEqual(['archive', 'unpublish'])
    expect(actionsFor('archived')).toEqual(['reopen'])
  })

  it('para publicar hay que pasar por revisión', () => {
    const toPublished = Object.values(COURSE_TRANSITIONS).filter((t) => t.to === 'published')
    expect(toPublished).toHaveLength(1)
    expect(toPublished[0]!.from).toEqual(['review'])
    expect(toPublished[0]!.needsChecks).toBe(true)
  })

  it('las acciones que retroceden o esconden exigen una nota', () => {
    for (const a of ['request_changes', 'unpublish', 'archive'] as const) expect(COURSE_TRANSITIONS[a].needsNote).toBe(true)
  })

  it('quien envía a revisión no puede aprobar su propio envío (salvo administradores)', () => {
    expect(approvalBlocker(7, 7, false)).toMatch(/Otra persona/)
    expect(approvalBlocker(7, 8, false)).toBeNull()
    expect(approvalBlocker(7, 7, true)).toBeNull()
    expect(approvalBlocker(7, null, false)).toBeNull()
  })

  it('las advertencias no bloquean; los errores sí', () => {
    expect(checksPass([{ level: 'warning', message: 'x' }])).toBe(true)
    expect(checksPass([{ level: 'error', message: 'x' }])).toBe(false)
  })

  it('detecta claves de respuesta incoherentes', () => {
    const ok = { type: 'single_choice' as const, options: [{ key: 'a', isCorrect: true, matchKey: null, correctPosition: null }, { key: 'b', isCorrect: false, matchKey: null, correctPosition: null }] }
    expect(answerKeyProblems(ok)).toEqual([])
    const none = { ...ok, options: ok.options.map((o) => ({ ...o, isCorrect: false })) }
    expect(answerKeyProblems(none).length).toBeGreaterThan(0)
  })
})
