import { eq } from 'drizzle-orm'
import { ulid } from 'ulid'
import { z } from 'zod'
import { accountPackages, schools } from '../../../database/schema'

const body = z.object({
  name: z.string().trim().min(3, 'Escribe un nombre para el paquete.').max(120),
  schoolId: z.number().int().positive().nullable().optional(),
  maxAccounts: z.number().int().min(1).max(5000).nullable().optional(),
  expiresAt: z.string().date('Fecha inválida.').nullable().optional(),
})

/** POST /api/admin/packages — crea un paquete de cuentas con un código único. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const db = useDb()
  if (data.schoolId) {
    const [s] = await db.select({ id: schools.id }).from(schools).where(eq(schools.id, data.schoolId))
    if (!s) throw createError({ statusCode: 400, message: 'El colegio no existe.' })
  }
  // Reintenta si (muy raramente) el código ya existe.
  for (let i = 0; i < 5; i++) {
    const code = newPackageCode()
    try {
      await db.insert(accountPackages).values({
        publicId: ulid(),
        name: data.name,
        code,
        schoolId: data.schoolId ?? null,
        maxAccounts: data.maxAccounts ?? null,
        expiresAt: data.expiresAt ? new Date(`${data.expiresAt}T23:59:59-05:00`) : null,
        createdByUserId: admin.id,
      })
      await audit(event, 'package.create', 'package', code, `Creó el paquete «${data.name}» (${code})`)
      return { code }
    } catch (e: any) {
      if (e?.cause?.code !== 'ER_DUP_ENTRY' && e?.code !== 'ER_DUP_ENTRY') throw e
    }
  }
  throw createError({ statusCode: 500, message: 'No se pudo generar un código único. Intenta de nuevo.' })
})
