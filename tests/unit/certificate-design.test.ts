import { describe, expect, it } from 'vitest'
import { CERT_PLACEHOLDERS, SAMPLE_CERT_DATA, certDesignSchema, defaultCertDesign, fillPlaceholders } from '../../shared/utils/certificate-design'
import { imageInfo } from '../../server/utils/cert-assets'

describe('diseño de certificados', () => {
  it('el diseño inicial es válido y usa los datos automáticos', () => {
    const d = defaultCertDesign()
    expect(certDesignSchema.safeParse(d).success).toBe(true)
    const texts = d.elements.flatMap((e) => (e.type === 'text' ? [e.text] : [])).join(' ')
    expect(texts).toContain('{{nombre}}')
    expect(texts).toContain('{{curso}}')
  })

  it('reemplaza los datos automáticos y deja los desconocidos', () => {
    expect(fillPlaceholders('Hola {{nombre}}, {{ curso }} {{otro}}', { nombre: 'Ana', curso: 'Fracciones' })).toBe('Hola Ana, Fracciones {{otro}}')
    for (const p of CERT_PLACEHOLDERS) expect(fillPlaceholders(`{{${p.key}}}`, SAMPLE_CERT_DATA)).not.toContain('{{')
  })

  it('rechaza colores, fuentes o imágenes inválidos y demasiados elementos', () => {
    const d = defaultCertDesign()
    expect(certDesignSchema.safeParse({ ...d, background: 'red' }).success).toBe(false)
    expect(certDesignSchema.safeParse({ ...d, elements: [{ ...d.elements[2], font: 'comic' }] }).success).toBe(false)
    expect(certDesignSchema.safeParse({ ...d, elements: [{ id: 'img1', type: 'image', x: 0, y: 0, w: 10, h: 10, assetId: 'corto' }] }).success).toBe(false)
    expect(certDesignSchema.safeParse({ ...d, elements: Array.from({ length: 81 }, () => d.elements[0]) }).success).toBe(false)
  })
})

describe('imágenes de certificados', () => {
  it('reconoce PNG y JPG por sus bytes y lee el tamaño', () => {
    const png = Buffer.alloc(33)
    png.writeUInt32BE(0x89504e47, 0)
    png.writeUInt32BE(0x0d0a1a0a, 4)
    png.write('IHDR', 12, 'ascii')
    png.writeUInt32BE(640, 16)
    png.writeUInt32BE(200, 20)
    expect(imageInfo(png)).toEqual({ mime: 'image/png', width: 640, height: 200 })

    // JPEG mínimo: SOI + APP0 (longitud 16) + SOF0 con alto 120 y ancho 300.
    const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, ...Array(14).fill(0), 0xff, 0xc0, 0x00, 0x11, 0x08, 0x00, 0x78, 0x01, 0x2c, 0x03, 0, 0, 0, 0, 0, 0, 0, 0, 0])
    expect(imageInfo(jpg)).toEqual({ mime: 'image/jpeg', width: 300, height: 120 })
  })

  it('rechaza SVG y otros formatos aunque digan ser imágenes', () => {
    expect(imageInfo(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'))).toBeNull()
    expect(imageInfo(Buffer.from('GIF89a......'))).toBeNull()
  })
})
