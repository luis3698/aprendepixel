import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { profiles } from '../../database/schema'

/**
 * POST /api/auth/check-alias → { available }
 * Se consulta ANTES de crear la cuenta en Firebase, para no dejar cuentas a medias si el alias está ocupado.
 */
export default defineEventHandler(async (event) => {
  const { alias } = await readValidated(event, z.object({ alias: aliasSchema }))
  await assertRateLimit(event, 'check_email')
  const [row] = await useDb().select({ id: profiles.userId }).from(profiles).where(eq(profiles.alias, alias)).limit(1)
  return { available: !row }
})
