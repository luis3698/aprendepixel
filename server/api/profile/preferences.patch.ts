import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { profiles } from '../../database/schema'

/** PATCH /api/profile/preferences — preferencias de accesibilidad y tema de colores (se aplican en cualquier dispositivo). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const data = await readValidated(
    event,
    z.object({
      textSize: z.number().int().min(80).max(200).optional(),
      highContrast: z.boolean().optional(),
      reducedMotion: z.boolean().optional(),
      ttsEnabled: z.boolean().optional(),
      theme: z.enum(['dark', 'light', 'system']).optional(),
    }),
  )
  if (Object.keys(data).length) await useDb().update(profiles).set(data).where(eq(profiles.userId, user.id))
  return { ok: true }
})
