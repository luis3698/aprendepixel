import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { municipalities, schoolRequests } from '../../database/schema'

/** POST /api/profile/school-request — "No encuentro mi colegio": queda pendiente de revisión manual. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const data = await readValidated(
    event,
    z.object({
      name: z.string().trim().min(3, 'Escribe el nombre del colegio.').max(255),
      municipalityCode: z.string().regex(/^\d{5}$/, 'Elige un municipio.'),
    }),
  )
  const [m] = await useDb().select({ id: municipalities.id }).from(municipalities).where(eq(municipalities.daneCode, data.municipalityCode))
  if (!m) throw createError({ statusCode: 400, statusMessage: 'Municipio inválido.' })
  await useDb().insert(schoolRequests).values({ userId: user.id, name: data.name, municipalityId: m.id })
  return { ok: true }
})
