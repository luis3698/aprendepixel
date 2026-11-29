/**
 * Genera los íconos PNG de la app instalable a partir del mismo pixel art del logo (public/favicon.svg).
 * Usa solo Node (zlib) para codificar PNG: sin dependencias externas.
 * Uso: node scripts/generate-icons.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

// Rejilla 8×8 del logo (misma que public/favicon.svg).
const PALETTE = { '.': [11, 18, 14], g: [74, 222, 128], l: [134, 239, 172], d: [34, 197, 94], k: [5, 46, 22] }
const GRID = [
  '........',
  '.llllll.',
  '.gggggg.',
  '.gkggkg.',
  '.gkggkg.',
  '.ggkkgg.',
  '.dddddd.',
  '........',
]

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}

/** Dibuja la rejilla escalada (vecino más cercano) dentro de un margen; el fondo llena todo el lienzo. */
function render(size, paddingRatio) {
  const pad = Math.round(size * paddingRatio)
  const cell = Math.floor((size - pad * 2) / 8)
  const offset = Math.floor((size - cell * 8) / 2)
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let y = 0; y < size; y++) {
    const row = y * (size * 3 + 1)
    raw[row] = 0 // filtro "None"
    for (let x = 0; x < size; x++) {
      const gx = Math.floor((x - offset) / cell)
      const gy = Math.floor((y - offset) / cell)
      const ch = gx >= 0 && gx < 8 && gy >= 0 && gy < 8 ? GRID[gy][gx] : '.'
      const [r, g, b] = PALETTE[ch]
      raw.set([r, g, b], row + 1 + x * 3)
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // profundidad de bits
  ihdr[9] = 2 // color RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync('public/icons', { recursive: true })
const icons = [
  ['public/icons/icon-192.png', 192, 0],
  ['public/icons/icon-512.png', 512, 0],
  // "maskable": el sistema puede recortar en círculo; el dibujo queda dentro de la zona segura (80 %).
  ['public/icons/icon-maskable-512.png', 512, 0.12],
  ['public/icons/apple-touch-icon.png', 180, 0.06],
]
for (const [file, size, pad] of icons) {
  writeFileSync(file, render(size, pad))
  console.log(`✓ ${file} (${size}×${size})`)
}
