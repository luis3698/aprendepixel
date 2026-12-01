import { z } from 'zod'

/**
 * Diseño de un certificado: un lienzo A4 horizontal (1123 × 794 px a 96 ppp) con elementos posicionados.
 * Se usa en el editor de la administración y al mostrar el certificado público. Los textos admiten datos
 * automáticos con llaves dobles, por ejemplo {{nombre}} o {{curso}}. Nunca se interpreta HTML.
 */
export const CERT_W = 1123
export const CERT_H = 794

export const CERT_FONTS = [
  { value: 'atkinson', label: 'Atkinson (legible)', css: '"Atkinson Hyperlegible", system-ui, sans-serif' },
  { value: 'serif', label: 'Clásica (serif)', css: '"Playfair Display", Georgia, "Times New Roman", serif' },
  { value: 'script', label: 'Manuscrita', css: '"Great Vibes", "Brush Script MT", cursive' },
  { value: 'pixel', label: 'Pixel', css: '"Press Start 2P", ui-monospace, monospace' },
  { value: 'sans', label: 'Sistema', css: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif' },
] as const
export type CertFont = (typeof CERT_FONTS)[number]['value']
export const certFontCss = (f: string) => CERT_FONTS.find((x) => x.value === f)?.css ?? CERT_FONTS[0].css

/** Datos automáticos disponibles en los textos. */
export const CERT_PLACEHOLDERS = [
  { key: 'nombre', label: 'Nombre (alias) del estudiante' },
  { key: 'curso', label: 'Título del curso' },
  { key: 'area', label: 'Área' },
  { key: 'grados', label: 'Grados del curso' },
  { key: 'horas', label: 'Horas de estudio' },
  { key: 'fecha', label: 'Fecha en que lo completó' },
  { key: 'codigo', label: 'Código de verificación' },
  { key: 'url', label: 'Enlace de verificación' },
] as const
export type CertData = Record<(typeof CERT_PLACEHOLDERS)[number]['key'], string>

export const SAMPLE_CERT_DATA: CertData = {
  nombre: 'Estudiante Ejemplo',
  curso: 'Fracciones: partes de un todo',
  area: 'Matemáticas',
  grados: '4.º a 5.º grado',
  horas: '3 horas',
  fecha: '30 de noviembre de 2026',
  codigo: 'AP-ABCD-123-XYZ',
  url: 'https://aprendepixel.example/certificado/AP-ABCD-123-XYZ',
}

/** Reemplaza {{dato}} por su valor. Los datos desconocidos se dejan tal cual. */
export function fillPlaceholders(text: string, data: Partial<CertData>): string {
  return text.replace(/\{\{\s*([a-z]+)\s*\}\}/g, (m, k: string) => (k in data ? (data as Record<string, string>)[k] ?? m : m))
}

const color = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color inválido.')
const box = {
  id: z.string().regex(/^[a-z0-9]{4,16}$/),
  x: z.number().min(-CERT_W).max(CERT_W * 2),
  y: z.number().min(-CERT_H).max(CERT_H * 2),
  w: z.number().min(4).max(CERT_W * 2),
  h: z.number().min(4).max(CERT_H * 2),
  rotation: z.number().min(-180).max(180).default(0),
  opacity: z.number().min(0).max(1).default(1),
  /** Capas: oculto (no se dibuja en el certificado) y bloqueado (no se mueve por error en el editor). */
  hidden: z.boolean().optional(),
  locked: z.boolean().optional(),
}

export const certTextSchema = z.object({
  ...box,
  type: z.literal('text'),
  text: z.string().max(600),
  font: z.enum(CERT_FONTS.map((f) => f.value) as [CertFont, ...CertFont[]]),
  size: z.number().min(6).max(160),
  bold: z.boolean().default(false),
  italic: z.boolean().default(false),
  color,
  align: z.enum(['left', 'center', 'right']).default('center'),
  uppercase: z.boolean().default(false),
  letterSpacing: z.number().min(-5).max(30).default(0),
})
export const certImageSchema = z.object({
  ...box,
  type: z.literal('image'),
  assetId: z.string().length(26),
  fit: z.enum(['contain', 'cover']).default('contain'),
})
export const certShapeSchema = z.object({
  ...box,
  type: z.literal('shape'),
  shape: z.enum(['rect', 'ellipse', 'line']),
  fill: color.nullable(),
  stroke: color.nullable(),
  strokeWidth: z.number().min(0).max(40).default(0),
  radius: z.number().min(0).max(400).default(0),
})
export const certElementSchema = z.discriminatedUnion('type', [certTextSchema, certImageSchema, certShapeSchema])

export const certDesignSchema = z.object({
  version: z.literal(1),
  background: color,
  backgroundAssetId: z.string().length(26).nullable().default(null),
  elements: z.array(certElementSchema).max(80, 'Máximo 80 elementos por certificado.'),
})

export type CertText = z.infer<typeof certTextSchema>
export type CertImage = z.infer<typeof certImageSchema>
export type CertShape = z.infer<typeof certShapeSchema>
export type CertElement = z.infer<typeof certElementSchema>
export type CertDesign = z.infer<typeof certDesignSchema>

/** Esquina desde la que se cambia el tamaño de un elemento en el editor. */
export type ResizeCorner = 'nw' | 'ne' | 'sw' | 'se'

export const newElementId = () => Math.random().toString(36).slice(2, 10).padEnd(6, '0')

/** Milímetros ↔ píxeles del lienzo (A4 horizontal: 297 mm = 1123 px). */
export const PX_PER_MM = CERT_W / 297
export const pxToMm = (px: number) => Math.round((px / PX_PER_MM) * 10) / 10
export const mmToPx = (mm: number) => Math.round(mm * PX_PER_MM)

/** Diseño inicial de una plantilla nueva (marco, títulos y datos automáticos en su lugar). */
export function defaultCertDesign(): CertDesign {
  const t = (id: string, y: number, text: string, size: number, extra: Partial<CertText> = {}): CertText => ({
    id, type: 'text', x: 80, y, w: CERT_W - 160, h: size * 1.5, rotation: 0, opacity: 1, text, font: 'serif', size, bold: false, italic: false,
    color: '#1f2937', align: 'center', uppercase: false, letterSpacing: 0, ...extra,
  })
  return {
    version: 1,
    background: '#fffdf7',
    backgroundAssetId: null,
    elements: [
      { id: 'marco1', type: 'shape', shape: 'rect', x: 24, y: 24, w: CERT_W - 48, h: CERT_H - 48, rotation: 0, opacity: 1, fill: null, stroke: '#14532d', strokeWidth: 10, radius: 0 },
      { id: 'marco2', type: 'shape', shape: 'rect', x: 48, y: 48, w: CERT_W - 96, h: CERT_H - 96, rotation: 0, opacity: 1, fill: null, stroke: '#ca8a04', strokeWidth: 2, radius: 0 },
      t('titulo', 110, 'Certificado de logro', 54, { bold: true, color: '#14532d' }),
      t('reconoce', 215, 'Se otorga a', 22, { font: 'atkinson', color: '#4b5563' }),
      t('nombre', 260, '{{nombre}}', 64, { font: 'script', color: '#111827' }),
      { id: 'linea', type: 'shape', shape: 'line', x: 300, y: 365, w: CERT_W - 600, h: 4, rotation: 0, opacity: 1, fill: null, stroke: '#ca8a04', strokeWidth: 2, radius: 0 },
      t('completo', 390, 'por completar el curso', 22, { font: 'atkinson', color: '#4b5563' }),
      t('curso', 430, '{{curso}}', 38, { bold: true }),
      t('detalle', 500, '{{area}} · {{grados}} · {{horas}} de estudio', 20, { font: 'atkinson', color: '#4b5563' }),
      t('fecha', 540, 'Completado el {{fecha}}', 20, { font: 'atkinson', color: '#4b5563' }),
      t('firma', 640, 'Coordinación académica', 18, { font: 'atkinson', x: 160, w: 320, color: '#374151' }),
      { id: 'lineaf', type: 'shape', shape: 'line', x: 180, y: 630, w: 280, h: 4, rotation: 0, opacity: 1, fill: null, stroke: '#374151', strokeWidth: 1, radius: 0 },
      t('codigo', 690, 'Código: {{codigo}} · Verifícalo en {{url}}', 13, { font: 'atkinson', color: '#6b7280', x: 560, w: 480, align: 'right' }),
    ],
  }
}
