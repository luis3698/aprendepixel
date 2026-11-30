import { sql } from 'drizzle-orm'

/** GET /api/admin/push — estado de las notificaciones push e historial de avisos enviados. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  const [[stats], history] = await Promise.all([
    rows<{ devices: number; users: number }>(sql`SELECT COUNT(*) AS devices, COUNT(DISTINCT user_id) AS users FROM push_tokens`),
    rows<{ title: string; body: string; link: string | null; audience: string; audience_value: string | null; recipients: number; delivered: number; failed: number; created_at: string; author: string | null }>(sql`
      SELECT b.title, b.body, b.link, b.audience, b.audience_value, b.recipients, b.delivered, b.failed, b.created_at, u.email AS author
      FROM push_broadcasts b LEFT JOIN users u ON u.id = b.created_by_user_id
      ORDER BY b.created_at DESC LIMIT 30`),
  ])
  return { available: pushAvailable(), devices: Number(stats?.devices ?? 0), users: Number(stats?.users ?? 0), history }
})
