import { sql } from 'drizzle-orm'
import { scheduleAfterMistake } from '../../shared/utils/review'

/**
 * Agrega al repaso las preguntas falladas por el estudiante.
 * Si ya estaban (incluso dominadas), vuelven a la caja 1 para repasarse mañana.
 * Un fallo aquí nunca impide guardar la respuesta principal.
 */
export async function addMistakesToReview(userId: number, questionIds: number[]) {
  if (!questionIds.length) return
  const { box, dueDate } = scheduleAfterMistake(colombiaDate())
  try {
    await useDb().execute(sql`
      INSERT INTO review_items (user_id, question_id, box, due_date, times_wrong)
      VALUES ${sql.join(questionIds.map((q) => sql`(${userId}, ${q}, ${box}, ${dueDate}, 1)`), sql`, `)}
      ON DUPLICATE KEY UPDATE box = ${box}, due_date = ${dueDate}, times_wrong = times_wrong + 1, mastered_at = NULL`)
  } catch (e) {
    console.error('[repaso] no se pudo programar', e)
  }
}
