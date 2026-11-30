import { eq, inArray } from 'drizzle-orm'
import { certificateAssets, certificateTemplates, courseCertificateTemplates } from '../database/schema'

/** Tamaño máximo de una imagen de certificado (firma, logo o fondo). */
export const CERT_ASSET_MAX_BYTES = 2 * 1024 * 1024

/**
 * Identifica una imagen PNG o JPEG por sus bytes (no por la extensión ni por lo que diga el navegador)
 * y devuelve su tamaño en píxeles. Cualquier otro formato (incluido SVG, que puede llevar código) se rechaza.
 */
export function imageInfo(buf: Buffer): { mime: 'image/png' | 'image/jpeg'; width: number; height: number } | null {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a && buf.toString('ascii', 12, 16) === 'IHDR') {
    return { mime: 'image/png', width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let i = 2
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i++
        continue
      }
      const marker = buf[i + 1]!
      const len = buf.readUInt16BE(i + 2)
      // Marcadores SOF (inicio de imagen) con el alto y el ancho.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { mime: 'image/jpeg', height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) }
      }
      i += 2 + len
    }
  }
  return null
}

/** Ids públicos de imágenes que usa un diseño (para comprobar que existen). */
export function designAssetIds(design: CertDesign): string[] {
  const ids = design.elements.filter((e): e is CertImage => e.type === 'image').map((e) => e.assetId)
  if (design.backgroundAssetId) ids.push(design.backgroundAssetId)
  return [...new Set(ids)]
}

/** Valida el diseño y que todas sus imágenes existan. */
export async function validateDesign(raw: unknown): Promise<CertDesign> {
  const parsed = certDesignSchema.safeParse(raw)
  if (!parsed.success) throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message ?? 'El diseño no es válido.' })
  const ids = designAssetIds(parsed.data)
  if (ids.length) {
    const found = await useDb().select({ id: certificateAssets.publicId }).from(certificateAssets).where(inArray(certificateAssets.publicId, ids))
    if (found.length !== ids.length) throw createError({ statusCode: 400, message: 'El diseño usa una imagen que ya no existe. Quítala y vuelve a guardar.' })
  }
  return parsed.data
}

/** Plantilla asignada al curso (o null si usa el diseño por defecto). */
export async function templateForCourse(courseId: number): Promise<CertDesign | null> {
  const [row] = await useDb()
    .select({ design: certificateTemplates.design })
    .from(courseCertificateTemplates)
    .innerJoin(certificateTemplates, eq(certificateTemplates.id, courseCertificateTemplates.templateId))
    .where(eq(courseCertificateTemplates.courseId, courseId))
  if (!row) return null
  const parsed = certDesignSchema.safeParse(typeof row.design === 'string' ? JSON.parse(row.design) : row.design)
  return parsed.success ? parsed.data : null
}

/** Busca una plantilla por su id público o responde 404. */
export async function getTemplateOr404(publicId: string) {
  const [t] = await useDb().select().from(certificateTemplates).where(eq(certificateTemplates.publicId, publicId))
  if (!t) throw createError({ statusCode: 404, message: 'Plantilla no encontrada.' })
  return t
}
