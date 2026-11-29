import { eq } from 'drizzle-orm'
import { grades, municipalities, profiles, schools } from '../../database/schema'

/** PUT /api/profile/onboarding — guarda grado, ubicación, colegio y avatar (requiere correo verificado). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const data = await readValidated(event, onboardingSchema)
  const db = useDb()

  const [grade] = await db.select({ id: grades.id }).from(grades).where(eq(grades.number, data.gradeNumber))
  if (!grade) throw createError({ statusCode: 400, statusMessage: 'Grado inválido.' })
  const avatarId = await usableAvatarId(user.id, data.avatarCode)

  let municipalityId: number | null = null
  if (data.municipalityCode) {
    const [m] = await db.select({ id: municipalities.id }).from(municipalities).where(eq(municipalities.daneCode, data.municipalityCode))
    if (!m) throw createError({ statusCode: 400, statusMessage: 'Municipio inválido.' })
    municipalityId = m.id
  }

  let schoolId: number | null = null
  if (data.schoolId) {
    const [s] = await db.select({ id: schools.id, municipalityId: schools.municipalityId }).from(schools).where(eq(schools.id, data.schoolId))
    // El colegio debe pertenecer al municipio elegido (coherencia de datos).
    if (!s || s.municipalityId !== municipalityId) {
      throw createError({ statusCode: 400, statusMessage: 'El colegio no corresponde al municipio elegido.' })
    }
    schoolId = s.id
  }

  await db
    .update(profiles)
    .set({ gradeId: grade.id, avatarId, municipalityId, schoolId, onboardingCompletedAt: new Date() })
    .where(eq(profiles.userId, user.id))
  return { ok: true }
})
