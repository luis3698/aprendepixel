import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { roles, userRoles, users } from '../../../database/schema'

const body = z.object({
  addRole: z.enum(['student', 'teacher', 'guardian', 'editor', 'admin']).optional(),
  removeRole: z.enum(['student', 'teacher', 'guardian', 'editor', 'admin']).optional(),
  status: z.enum(['active', 'suspended']).optional(),
})

/**
 * PATCH /api/admin/users/:id — dar o quitar roles y suspender o reactivar cuentas.
 * Un administrador no puede quitarse su propio rol de admin ni suspenderse a sí mismo.
 * Suspender cierra todas las sesiones de la cuenta y la deshabilita también en Firebase.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const db = useDb()
  const [target] = await db.select({ id: users.id, firebaseUid: users.firebaseUid, status: users.status }).from(users).where(eq(users.publicId, getRouterParam(event, 'id') ?? ''))
  if (!target || target.status === 'deleted') throw createError({ statusCode: 404, message: 'Cuenta no encontrada.' })
  const self = target.id === admin.id
  if (self && (data.removeRole === 'admin' || data.status === 'suspended')) {
    throw createError({ statusCode: 400, message: 'No puedes quitarte el rol de administración ni suspender tu propia cuenta.' })
  }
  const roleId = async (code: string) => (await db.select({ id: roles.id }).from(roles).where(eq(roles.code, code as never)))[0]!.id
  if (data.addRole) {
    const id = await roleId(data.addRole)
    await db.insert(userRoles).values({ userId: target.id, roleId: id }).onDuplicateKeyUpdate({ set: { roleId: id } })
  }
  if (data.removeRole) await db.delete(userRoles).where(and(eq(userRoles.userId, target.id), eq(userRoles.roleId, await roleId(data.removeRole))))
  if (data.status && data.status !== target.status) {
    // También en Firebase, para que no pueda obtener tokens nuevos.
    await setAccountSuspended(target.id, target.firebaseUid, data.status === 'suspended')
  }
  const changes = [data.addRole && `agregó el rol ${data.addRole}`, data.removeRole && `quitó el rol ${data.removeRole}`, data.status && data.status !== target.status && (data.status === 'suspended' ? 'bloqueó la cuenta' : 'reactivó la cuenta')].filter(Boolean)
  if (changes.length) await audit(event, 'user.update', 'user', getRouterParam(event, 'id') ?? '', `Cuenta ${target.id}: ${changes.join(', ')}`)
  return { ok: true }
})
