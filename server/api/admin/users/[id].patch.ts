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
  if (!target || target.status === 'deleted') throw createError({ statusCode: 404, statusMessage: 'Cuenta no encontrada.' })
  const self = target.id === admin.id
  if (self && (data.removeRole === 'admin' || data.status === 'suspended')) {
    throw createError({ statusCode: 400, statusMessage: 'No puedes quitarte el rol de administración ni suspender tu propia cuenta.' })
  }
  const roleId = async (code: string) => (await db.select({ id: roles.id }).from(roles).where(eq(roles.code, code as never)))[0]!.id
  if (data.addRole) {
    const id = await roleId(data.addRole)
    await db.insert(userRoles).values({ userId: target.id, roleId: id }).onDuplicateKeyUpdate({ set: { roleId: id } })
  }
  if (data.removeRole) await db.delete(userRoles).where(and(eq(userRoles.userId, target.id), eq(userRoles.roleId, await roleId(data.removeRole))))
  if (data.status && data.status !== target.status) {
    if (target.status === 'pending' && data.status === 'active') throw createError({ statusCode: 400, statusMessage: 'La cuenta debe verificar su correo para activarse.' })
    await db.update(users).set({ status: data.status }).where(eq(users.id, target.id))
    if (data.status === 'suspended') await revokeAllSessions(target.id)
    // En Firebase también, para que no pueda obtener tokens nuevos.
    if (!target.firebaseUid.startsWith('demo-sin-acceso')) {
      await firebaseAuth().updateUser(target.firebaseUid, { disabled: data.status === 'suspended' }).catch(() => {})
    }
  }
  return { ok: true }
})
