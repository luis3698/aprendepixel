import { eq } from 'drizzle-orm'
import { avatars, grades, municipalities, profiles, schools, departments } from '../../database/schema'

/** GET /api/auth/me — datos de la sesión actual para la interfaz (o null). */
export default defineEventHandler(async (event) => {
  const user = await getSessionUser(event)
  if (!user) return null

  const [p] = await useDb()
    .select({
      alias: profiles.alias,
      avatarCode: avatars.code,
      gradeNumber: grades.number,
      municipalityCode: municipalities.daneCode,
      municipalityName: municipalities.name,
      departmentName: departments.name,
      schoolId: schools.id,
      schoolName: schools.name,
      rankingVisibility: profiles.rankingVisibility,
      textSize: profiles.textSize,
      highContrast: profiles.highContrast,
      reducedMotion: profiles.reducedMotion,
      ttsEnabled: profiles.ttsEnabled,
      theme: profiles.theme,
      onboardingCompletedAt: profiles.onboardingCompletedAt,
    })
    .from(profiles)
    .leftJoin(avatars, eq(avatars.id, profiles.avatarId))
    .leftJoin(grades, eq(grades.id, profiles.gradeId))
    .leftJoin(municipalities, eq(municipalities.id, profiles.municipalityId))
    .leftJoin(departments, eq(departments.id, municipalities.departmentId))
    .leftJoin(schools, eq(schools.id, profiles.schoolId))
    .where(eq(profiles.userId, user.id))
    .limit(1)

  return {
    roles: await getUserRoles(user.id),
    id: user.publicId,
    email: user.email,
    status: user.status,
    emailVerified: user.emailVerified,
    profile: p ? { ...p, onboardingDone: !!p.onboardingCompletedAt } : null,
  }
})
