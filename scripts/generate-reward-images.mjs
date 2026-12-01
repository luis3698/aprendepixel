/**
 * Genera las imágenes pixel art de las notificaciones de logros y retos (public/notificaciones/*.png).
 * - <tipo>.png: ícono cuadrado de 256 px (se muestra junto al texto de la notificación).
 * - <tipo>-banner.png: imagen ancha de 720 × 360 px (algunos sistemas la muestran grande).
 * Usa solo Node (zlib) para codificar PNG: sin dependencias externas.
 * Uso: npm run imagenes:logros
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

// Íconos 8 × 8 (los mismos de la interfaz) + uno de «reto».
const ICONS = {
  trophy: ['########', '#.####.#', '#.####.#', '.######.', '..####..', '...##...', '..####..', '.######.'],
  flame: ['...#....', '...##...', '..###...', '..####..', '.######.', '.##.###.', '.#...##.', '..####..'],
  star: ['...##...', '...##...', '########', '.######.', '..####..', '.##..##.', '##....##', '........'],
  book: ['########', '#..##..#', '#..##..#', '#..##..#', '#..##..#', '#..##..#', '########', '...##...'],
  home: ['...##...', '..####..', '.######.', '########', '.##..##.', '.##..##.', '.##..##.', '.######.'],
  reto: ['.######.', '#......#', '#.#..#.#', '#......#', '#.####.#', '#......#', '.######.', '........'],
}
const COLORS = {
  trophy: [252, 211, 77],
  flame: [251, 146, 60],
  star: [253, 224, 71],
  book: [125, 211, 252],
  home: [134, 239, 172],
  reto: [74, 222, 128],
}
const BG = [11, 18, 14]
const PANEL = [17, 27, 21]
const FRAME = [42, 64, 51]
const SPARKS = [
  [252, 211, 77],
  [134, 239, 172],
  [125, 211, 252],
  [249, 168, 212],
  [196, 181, 253],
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
function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 3 + 1) * h)
  for (let y = 0; y < h; y++) {
    const row = y * (w * 3 + 1)
    raw[row] = 0
    for (let x = 0; x < w; x++) raw.set(pixel(x, y), row + 1 + x * 3)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}
const shade = (c, f) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * f))))

/** Color del ícono en (gx, gy) de la rejilla 8 × 8, con una sombra de un píxel abajo a la derecha. */
function iconAt(name, gx, gy) {
  const g = ICONS[name]
  const on = (x, y) => y >= 0 && y < 8 && x >= 0 && x < 8 && g[y][x] === '#'
  if (on(gx, gy)) return gy < 3 ? shade(COLORS[name], 1.08) : COLORS[name]
  if (on(gx - 1, gy - 1)) return shade(COLORS[name], 0.35)
  return null
}

function square(name, size = 256) {
  const cell = 24
  const off = Math.floor((size - cell * 8) / 2)
  return png(size, size, (x, y) => {
    const border = x < 12 || y < 12 || x >= size - 12 || y >= size - 12
    if (border) return x < 6 || y < 6 || x >= size - 6 || y >= size - 6 ? FRAME : PANEL
    const c = iconAt(name, Math.floor((x - off) / cell), Math.floor((y - off) / cell))
    return c ?? BG
  })
}

function banner(name, w = 720, h = 360) {
  const cell = 30
  const ox = Math.floor((w - cell * 8) / 2)
  const oy = Math.floor((h - cell * 8) / 2)
  // Chispas fijas (siempre las mismas), en una rejilla de 12 px.
  const sparks = new Map()
  let seed = name.length * 97 + 13
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  for (let i = 0; i < 46; i++) {
    const sx = Math.floor(rnd() * (w / 12))
    const sy = Math.floor(rnd() * (h / 12))
    const cx = sx * 12 + 6
    const cy = sy * 12 + 6
    if (Math.abs(cx - w / 2) < 170 && Math.abs(cy - h / 2) < 150) continue
    sparks.set(`${sx},${sy}`, SPARKS[i % SPARKS.length])
  }
  return png(w, h, (x, y) => {
    const ic = iconAt(name, Math.floor((x - ox) / cell), Math.floor((y - oy) / cell))
    if (ic) return ic
    const s = sparks.get(`${Math.floor(x / 12)},${Math.floor(y / 12)}`)
    if (s && x % 12 >= 3 && x % 12 < 9 && y % 12 >= 3 && y % 12 < 9) return s
    // Rayos suaves desde el centro.
    const a = Math.atan2(y - h / 2, x - w / 2)
    return Math.floor(((a + Math.PI) / (Math.PI * 2)) * 16) % 2 === 0 ? PANEL : BG
  })
}

mkdirSync('public/notificaciones', { recursive: true })
for (const name of Object.keys(ICONS)) {
  writeFileSync(`public/notificaciones/${name}.png`, square(name))
  writeFileSync(`public/notificaciones/${name}-banner.png`, banner(name))
  console.log(`✓ public/notificaciones/${name}.png y ${name}-banner.png`)
}
