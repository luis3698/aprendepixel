import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { siteSettings } from '../database/schema'

/**
 * Ajustes del sitio guardados en la base de datos. Se guardan en memoria unos segundos
 * para no consultar la base en cada petición (el modo mantenimiento se revisa en todas).
 */
export const maintenanceSchema = z.object({
  enabled: z.boolean(),
  message: z.string().trim().max(300).default(''),
  /** Fecha y hora estimada de regreso (texto libre para mostrar), opcional. */
  until: z.string().trim().max(60).default(''),
})
export type Maintenance = z.infer<typeof maintenanceSchema>
const DEFAULT_MAINTENANCE: Maintenance = { enabled: false, message: '', until: '' }

let cache: { value: Maintenance; at: number } | null = null
const TTL_MS = 10_000

export async function getMaintenance(fresh = false): Promise<Maintenance> {
  if (!fresh && cache && Date.now() - cache.at < TTL_MS) return cache.value
  try {
    const [row] = await useDb().select({ value: siteSettings.value }).from(siteSettings).where(eq(siteSettings.key, 'maintenance'))
    const raw = typeof row?.value === 'string' ? JSON.parse(row.value) : row?.value
    const parsed = maintenanceSchema.safeParse(raw)
    cache = { value: parsed.success ? parsed.data : DEFAULT_MAINTENANCE, at: Date.now() }
  } catch {
    // Si la base de datos no responde, el sitio no se bloquea por este ajuste.
    cache = { value: DEFAULT_MAINTENANCE, at: Date.now() }
  }
  return cache.value
}

export async function setMaintenance(value: Maintenance, userId: number) {
  await useDb()
    .insert(siteSettings)
    .values({ key: 'maintenance', value, updatedByUserId: userId })
    .onDuplicateKeyUpdate({ set: { value, updatedByUserId: userId } })
  cache = { value, at: Date.now() }
}

/** Chat educativo (Tutor Pixel): se puede apagar desde Ajustes del sitio. Encendido por defecto. */
export const chatSettingsSchema = z.object({
  enabled: z.boolean(),
  /** Mensaje opcional que ven los estudiantes mientras está apagado. */
  message: z.string().trim().max(200).default(''),
})
export type ChatSettings = z.infer<typeof chatSettingsSchema>
const DEFAULT_CHAT: ChatSettings = { enabled: true, message: '' }
let chatCache: { value: ChatSettings; at: number } | null = null

export async function getChatSettings(fresh = false): Promise<ChatSettings> {
  if (!fresh && chatCache && Date.now() - chatCache.at < TTL_MS) return chatCache.value
  try {
    const [row] = await useDb().select({ value: siteSettings.value }).from(siteSettings).where(eq(siteSettings.key, 'chat'))
    const raw = typeof row?.value === 'string' ? JSON.parse(row.value) : row?.value
    const parsed = chatSettingsSchema.safeParse(raw)
    chatCache = { value: parsed.success ? parsed.data : DEFAULT_CHAT, at: Date.now() }
  } catch {
    chatCache = { value: DEFAULT_CHAT, at: Date.now() }
  }
  return chatCache.value
}

export async function setChatSettings(value: ChatSettings, userId: number) {
  await useDb()
    .insert(siteSettings)
    .values({ key: 'chat', value, updatedByUserId: userId })
    .onDuplicateKeyUpdate({ set: { value, updatedByUserId: userId } })
  chatCache = { value, at: Date.now() }
}
