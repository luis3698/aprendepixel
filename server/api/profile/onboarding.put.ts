import { eq } from 'drizzle-orm'
import { avatars, grades, municipalities, profiles, schools } from '../../database/schema'

/** PUT /api/profile/onboarding — guarda grado, ubicación, colegio y avatar (requiere correo verificado). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const data = await readValidated(event, onboardingSchema)
  const db = useDb()

  const [grade] = await db.select({ id: grades.id }).from(grades).where(eq(grades.number, data.gradeNumber))
  const [avatar] = await db.select({ id: avatars.id }).from(avatars).where(eq(avatars.code, data.avatarCode))
  if (!grade || !avatar) throw createError({ statusCode: 400, statusMessage: 'Grado o avatar inválido.' })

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
    .set({ gradeId: grade.id, avatarId: avatar.id, municipalityId, schoolId, onboardingCompletedAt: new Date() })
    .where(eq(profiles.userId, user.id))
  return { ok: true }
})
