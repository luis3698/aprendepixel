import { sql } from 'drizzle-orm'
import type { PreguntaEncuesta } from '../../../shared/utils/surveys'

/** GET /api/surveys/pending — la encuesta activa más reciente que la persona aún no ha respondido ni omitido. */
export default defineEventHandler(async (event) => {
  const user = await getSessionUser(event)
  if (!user) return { encuesta: null }
  const roles = await getUserRoles(user.id)
  const audiencias = ['all', ...roles.filter((r) => ['student', 'teacher', 'guardian'].includes(r))]
  const [s] = await rows<{ id: number; public_id: string; title: string; intro: string | null; questions: string | PreguntaEncuesta[] }>(sql`
    SELECT s.id, s.public_id, s.title, s.intro, s.questions FROM surveys s
    WHERE s.is_active = 1 AND (s.ends_at IS NULL OR s.ends_at > ${new Date()})
      AND s.audience IN (${sql.join(audiencias.map((a) => sql`${a}`), sql`, `)})
      AND NOT EXISTS (SELECT 1 FROM survey_responses r WHERE r.survey_id = s.id AND r.user_id = ${user.id})
    ORDER BY s.created_at DESC LIMIT 1`)
  if (!s) return { encuesta: null }
  return { encuesta: { id: s.public_id, title: s.title, intro: s.intro, questions: typeof s.questions === 'string' ? JSON.parse(s.questions) : s.questions } }
})
