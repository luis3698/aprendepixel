import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { AVATARS, BADGES } from '../../shared/utils/gamification'

const sprites = readFileSync(new URL('../../app/components/pixel/PixelAvatar.vue', import.meta.url), 'utf8')

describe('catálogo de avatares', () => {
  it('los códigos son únicos y hay exactamente un avatar por defecto', () => {
    expect(new Set(AVATARS.map((a) => a.code)).size).toBe(AVATARS.length)
    expect(AVATARS.filter((a) => a.isDefault)).toHaveLength(1)
  })

  it('cada avatar bloqueado usa una insignia existente y explica cómo ganarla', () => {
    const codes = new Set(BADGES.map((b) => b.code))
    for (const a of AVATARS.filter((x) => x.badge)) {
      expect(codes.has(a.badge!), a.code).toBe(true)
      expect(a.how, a.code).toBeTruthy()
    }
  })

  it('cada avatar tiene su dibujo pixel', () => {
    for (const a of AVATARS) expect(sprites.includes(`'${a.code}': {`) || sprites.includes(`  ${a.code}: {`), a.code).toBe(true)
  })

  it('hay avatares que se desbloquean con pruebas (diagnóstico y simulacros)', () => {
    const tests = AVATARS.filter((a) => ['brujula', 'primer-simulacro', 'simulacro-70'].includes(a.badge ?? ''))
    expect(tests.length).toBeGreaterThanOrEqual(3)
  })
})
