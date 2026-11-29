/**
 * Carga en el repaso los errores anteriores a la existencia de esta función (idempotente).
 * Considera: primer intento fallido en prácticas y respuestas incorrectas en retos/evaluaciones.
 * Las preguntas quedan disponibles para repasar desde hoy. Uso: npm run review:backfill
 */
import 'dotenv/config'
import { sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'
import { colombiaDate } from '../../../shared/utils/gamification'

async function main() {
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const today = colombiaDate()
  const [res] = (await db.execute(sql`
    INSERT IGNORE INTO review_items (user_id, question_id, box, due_date, times_wrong)
    SELECT at.user_id, aa.question_id, 1, ${today}, COUNT(*)
    FROM attempt_answers aa
    JOIN assessment_attempts at ON at.id = aa.attempt_id
    JOIN assessments a ON a.id = at.assessment_id
    WHERE aa.is_correct = 0 AND (a.type <> 'practice' OR aa.try_number = 1)
    GROUP BY at.user_id, aa.question_id`)) as unknown as [{ affectedRows: number }]
  console.log(`✓ Repaso: ${res.affectedRows} pregunta(s) agregadas a partir de errores anteriores`)
  await pool.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
