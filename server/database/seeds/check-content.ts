/**
 * Verificación de coherencia del contenido importado (npm run content:check).
 * Para cada pregunta publicada:
 *  1. Construye la respuesta correcta a partir de la clave guardada y comprueba que el calificador la acepta.
 *  2. Construye una respuesta incorrecta y comprueba que el calificador la rechaza.
 * Detecta errores de autoría (p. ej., opción correcta mal marcada o tolerancias imposibles).
 */
import 'dotenv/config'
import { eq, inArray } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'
import { grade, solutionFor, type AnswerKey } from '../../utils/grading'

function correctResponse(k: AnswerKey): unknown {
  const sol = solutionFor(k) as Record<string, unknown>
  switch (k.type) {
    case 'single_choice':
    case 'true_false':
      return { option: (sol.options as string[])[0] }
    case 'multi_choice':
      return { options: sol.options }
    case 'ordering':
      return { order: sol.order }
    case 'matching':
      return { pairs: sol.pairs }
    case 'numeric':
      return { value: sol.value }
    case 'short_text':
      return { text: sol.text }
  }
}

function wrongResponse(k: AnswerKey): unknown {
  switch (k.type) {
    case 'single_choice':
    case 'true_false':
      return { option: k.options.find((o) => !o.isCorrect)?.key ?? 'zz' }
    case 'multi_choice':
      return { options: k.options.filter((o) => !o.isCorrect).map((o) => o.key) }
    case 'ordering':
      return { order: [...(solutionFor(k) as { order: string[] }).order].reverse() }
    case 'matching': {
      const keys = k.options.map((o) => o.key)
      const vals = k.options.map((o) => o.matchKey!)
      return { pairs: Object.fromEntries(keys.map((key, i) => [key, vals[(i + 1) % vals.length]])) }
    }
    case 'numeric':
      return { value: (k.numeric?.value ?? 0) + (k.numeric?.tolerance ?? 0) + 1 }
    case 'short_text':
      return { text: 'respuesta-incorrecta-de-prueba' }
  }
}

async function main() {
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const qs = await db.select().from(s.questions).where(eq(s.questions.status, 'published'))
  const ids = qs.map((q) => q.id)
  const [opts, nums, texts] = await Promise.all([
    db.select().from(s.questionOptions).where(inArray(s.questionOptions.questionId, ids)),
    db.select().from(s.questionNumericAnswers).where(inArray(s.questionNumericAnswers.questionId, ids)),
    db.select().from(s.questionTextAnswers).where(inArray(s.questionTextAnswers.questionId, ids)),
  ])

  const problems: string[] = []
  const byType: Record<string, number> = {}
  for (const q of qs) {
    byType[q.type] = (byType[q.type] ?? 0) + 1
    const n = nums.find((x) => x.questionId === q.id)
    const key: AnswerKey = {
      type: q.type,
      options: opts.filter((o) => o.questionId === q.id).map((o) => ({ key: o.key, isCorrect: o.isCorrect, matchKey: o.matchKey, correctPosition: o.correctPosition })),
      numeric: n ? { value: Number(n.value), tolerance: Number(n.tolerance) } : null,
      accepted: texts.filter((t) => t.questionId === q.id).map((t) => t.acceptedText),
    }
    if (!grade(key, correctResponse(key))) problems.push(`✗ ${q.key}: la respuesta correcta NO se acepta`)
    if (grade(key, wrongResponse(key))) problems.push(`✗ ${q.key}: una respuesta incorrecta se acepta`)
  }

  console.log(`Preguntas revisadas: ${qs.length} · por tipo: ${JSON.stringify(byType)}`)
  if (problems.length) {
    console.error(problems.join('\n'))
    process.exitCode = 1
  } else {
    console.log('✓ Todas las claves de respuesta son coherentes')
  }
  await pool.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
