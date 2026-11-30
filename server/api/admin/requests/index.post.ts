import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { schoolContentRequests, schools } from '../../../database/schema'

const body = z.object({
  schoolId: z.number().int().positive({ message: 'Elige el colegio.' }),
  requestedType: z.enum(['course', 'path', 'test']),
  grades: z.array(z.number().int().min(1).max(11)).min(1, 'Elige al menos un grado.').max(11),
  title: z.string().trim().min(3, 'Escribe un título.').max(160),
  description: z.string().trim().min(10, 'Describe qué necesita el colegio (mínimo 10 caracteres).').max(5000),
  requesterRole: z.string().trim().max(120).optional(),
})

/** POST /api/admin/requests — registra la solicitud de un colegio (sin datos personales: solo el cargo). */
export default defineEventHandler(async (event) => {
  const user = await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const db = useDb()
  const [school] = await db.select({ id: schools.id }).from(schools).where(eq(schools.id, data.schoolId))
  if (!school) throw createError({ statusCode: 400, message: 'El colegio no existe.' })
  const [res] = await db
    .insert(schoolContentRequests)
    .values({
      schoolId: data.schoolId,
      requestedType: data.requestedType,
      gradeNumbers: [...new Set(data.grades)].sort((a, b) => a - b).join(','),
      title: data.title,
      description: data.description,
      requesterRole: data.requesterRole || null,
      createdByUserId: user.id,
    })
    .$returningId()
  await audit(event, 'request.create', 'school_request', res!.id, `Registró una solicitud del colegio ${data.schoolId}`)
  return { id: res!.id }
})
