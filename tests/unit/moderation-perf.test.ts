import { describe, expect, it } from 'vitest'
import { moderateText } from '../../shared/utils/moderation'

describe('moderación: rendimiento', () => {
  it('textos hechos para ser lentos se procesan rápido', () => {
    const traps = [' '.repeat(50000) + 'x', '( '.repeat(20000), ' arroba'.repeat(5000), '1 '.repeat(20000) + 'a', 'a.'.repeat(20000), 'tres '.repeat(10000) + 'x']
    for (const t of traps) {
      const t0 = performance.now()
      moderateText(t)
      expect(performance.now() - t0).toBeLessThan(200)
    }
  })
})
