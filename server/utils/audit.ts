import type { H3Event } from 'h3'
import { auditLogs } from '../database/schema'

/**
 * Registro de auditoría de la administración: quién hizo qué y cuándo.
 * Nunca guarda contraseñas, tokens ni contenido sensible; solo una descripción corta.
 * Si el registro falla, la acción principal no se interrumpe (se informa en la consola del servidor).
 */
export async function audit(event: H3Event, action: string, entityType: string, entityId: string | number | null, summary: string) {
  const actor = event.context.user as { id: number; email: string } | null | undefined
  try {
    await useDb()
      .insert(auditLogs)
      .values({
        actorUserId: actor?.id ?? null,
        actorEmail: actor?.email ?? null,
        action: action.slice(0, 60),
        entityType: entityType.slice(0, 40),
        entityId: entityId === null ? null : String(entityId).slice(0, 64),
        summary: summary.slice(0, 400),
      })
  } catch (e) {
    console.error('[auditoría] No se pudo registrar:', action, e instanceof Error ? e.message : e)
  }
}
