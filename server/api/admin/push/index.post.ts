import { sql } from 'drizzle-orm'
import { z } from 'zod'
import { pushBroadcasts } from '../../../database/schema'

const body = z
  .object({
    audience: z.enum(['all', 'role', 'school', 'package']),
    role: z.enum(['student', 'teacher', 'guardian', 'editor', 'admin']).optional(),
    school: z.number().int().positive().optional(),
    package: z.string().length(26).optional(),
    title: z.string().trim().min(3, 'Escribe un título.').max(80),
    body: z.string().trim().min(3, 'Escribe el mensaje.').max(240),
    link: pushLinkSchema.nullable().optional(),
    image: z.enum(PUSH_IMAGE_NAMES).nullable().optional(),
    dryRun: z.boolean().optional(),
  })
  .refine((d) => d.audience !== 'role' || d.role, { message: 'Elige un rol.' })
  .refine((d) => d.audience !== 'school' || d.school, { message: 'Elige un colegio.' })
  .refine((d) => d.audience !== 'package' || d.package, { message: 'Elige un paquete.' })

/**
 * POST /api/admin/push — envía un aviso push a todos, a un rol, a un colegio o a un paquete de cuentas.
 * Con dryRun solo cuenta destinatarios y dispositivos. Solo llega a cuentas activas que aceptaron notificaciones.
 */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, body)
  const filter: UserFilter = { status: 'active' }
  if (data.audience === 'role') filter.role = data.role
  if (data.audience === 'school') filter.school = data.school
  if (data.audience === 'package') filter.package = data.package

  const ids = (await rows<{ id: number }>(sql`SELECT u.id ${USER_FROM} WHERE ${userWhere(filter)}`)).map((r) => Number(r.id))
  const [devices] = ids.length
    ? await rows<{ n: number }>(sql`SELECT COUNT(*) AS n FROM push_tokens WHERE user_id IN (${sql.join(ids.map((i) => sql`${i}`), sql`, `)})`)
    : [{ n: 0 }]
  if (data.dryRun) return { users: ids.length, devices: Number(devices?.n ?? 0), available: pushAvailable() }
  if (!pushAvailable()) throw createError({ statusCode: 409, message: 'Las notificaciones push necesitan el proyecto real de Firebase (revisa el archivo .env).' })

  const res = await sendPush(ids, { title: data.title, body: data.body, link: data.link ?? null, image: data.image ?? null })
  await useDb()
    .insert(pushBroadcasts)
    .values({
      title: data.title,
      body: data.body,
      link: data.link ?? null,
      audience: data.audience,
      audienceValue: data.audience === 'role' ? data.role! : data.audience === 'school' ? String(data.school) : data.audience === 'package' ? data.package! : null,
      recipients: ids.length,
      delivered: res.delivered,
      failed: res.failed,
      createdByUserId: admin.id,
    })
  await audit(event, 'push.broadcast', 'push', data.audience, `Envió el aviso «${data.title}» a ${ids.length} cuenta(s) (${res.delivered} entregados)`)
  return { users: ids.length, ...res }
})
