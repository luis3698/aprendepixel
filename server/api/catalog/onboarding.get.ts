import { asc, eq } from 'drizzle-orm'
import { avatars, educationLevels, grades } from '../../database/schema'

/** GET /api/catalog/onboarding — grados (con nivel) y avatares para la configuración inicial. */
export default defineCachedEventHandler(
  async () => {
    const db = useDb()
    const [gradeRows, avatarRows] = await Promise.all([
      db
        .select({ number: grades.number, name: grades.name, level: educationLevels.name })
        .from(grades)
        .innerJoin(educationLevels, eq(educationLevels.id, grades.educationLevelId))
        .orderBy(asc(grades.number)),
      db.select({ code: avatars.code, name: avatars.name, isDefault: avatars.isDefault }).from(avatars).orderBy(asc(avatars.id)),
    ])
    return { grades: gradeRows, avatars: avatarRows }
  },
  { maxAge: 60 * 60, name: 'catalog-onboarding' },
)
