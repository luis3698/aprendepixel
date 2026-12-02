import { eq } from 'drizzle-orm'
import { ulid } from 'ulid'
import { announcements, schools } from '../../../database/schema'

/** POST /api/admin/announcements — crea un anuncio para el sitio. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, announcementSchema)
  if (data.audience === 'school') {
    const [s] = await useDb().select({ id: schools.id }).from(schools).where(eq(schools.id, data.schoolId!))
    if (!s) throw createError({ statusCode: 400, message: 'El colegio no existe.' })
  }
  await assertImageExists(data.imageId)
  const publicId = ulid()
  await useDb()
    .insert(announcements)
    .values({ publicId, ...announcementValues(data), createdByUserId: admin.id })
  await audit(event, 'announcement.create', 'announcement', publicId, `Creó el anuncio «${data.title}»`)
  return { id: publicId }
})
