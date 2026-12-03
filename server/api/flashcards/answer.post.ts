import { sql } from 'drizzle-orm'
import { z } from 'zod'
import { calificarTarjeta } from '../../../shared/utils/flashcards'
import { colombiaDate } from '../../../shared/utils/gamification'
import { rows } from '../../utils/admin-stats'

/** POST /api/flashcards/answer — autoevaluación de una tarjeta («Lo sabía» / «Aún no») y su próximo repaso. */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidated(event, z.object({ key: z.string().min(3).max(220), sabia: z.boolean() }))
  const sep = body.key.indexOf('|')
  if (sep < 1) throw createError({ statusCode: 400, message: 'Tarjeta inválida.' })
  const slug = body.key.slice(0, sep)
  const normalized = body.key.slice(sep + 1)

  // Solo términos de cursos en los que el estudiante está inscrito.
  const [t] = await rows<{ id: number; box: number | null; known: number | null; forgot: number | null }>(sql`
    SELECT g.id, fp.box, fp.times_known AS known, fp.times_forgot AS forgot
    FROM glossary_terms g JOIN courses c ON c.id = g.course_id
    JOIN enrollments e ON e.course_id = c.id AND e.user_id = ${user.id}
    LEFT JOIN flashcard_progress fp ON fp.user_id = ${user.id} AND fp.term_id = g.id
    WHERE c.slug = ${slug} AND g.normalized_term = ${normalized} LIMIT 1`)
  if (!t) throw createError({ statusCode: 404, message: 'Tarjeta no encontrada.' })

  const next = calificarTarjeta(t.box === null ? null : Number(t.box), body.sabia, colombiaDate())
  const now = new Date()
  await useDb().execute(sql`
    INSERT INTO flashcard_progress (user_id, term_id, box, due_date, times_known, times_forgot, last_reviewed_at, mastered_at)
    VALUES (${user.id}, ${t.id}, ${next.box}, ${next.dueDate}, ${body.sabia ? 1 : 0}, ${body.sabia ? 0 : 1}, ${now}, ${next.mastered ? now : null})
    ON DUPLICATE KEY UPDATE box = VALUES(box), due_date = VALUES(due_date), times_known = times_known + VALUES(times_known),
      times_forgot = times_forgot + VALUES(times_forgot), last_reviewed_at = VALUES(last_reviewed_at), mastered_at = VALUES(mastered_at)`)
  return next
})
