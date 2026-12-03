/**
 * Valida el contenido generado con el mismo esquema que usa el importador (sin tocar la base de datos).
 *   npx tsx scripts/contenido/revisar.ts              → valida todo
 *   npx tsx scripts/contenido/revisar.ts matematicas-2 → además muestra las actividades de ese curso
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { courseSchema, standaloneTestSchema } from '../../server/content/schema'

const ver = process.argv[2]
let problemas = 0
for (const slug of readdirSync('content/courses')) {
  const raw = JSON.parse(readFileSync(join('content/courses', slug, 'course.json'), 'utf8'))
  const r = courseSchema.safeParse(raw)
  if (!r.success) {
    problemas++
    console.log(`✘ ${slug}: ${r.error.issues.slice(0, 5).map((i) => `${i.path.join('.')}: ${i.message}`).join(' | ')}`)
  }
  if (slug === ver) {
    const qs = [...raw.modules.flatMap((m: any) => [...m.lessons.flatMap((l: any) => l.practice), ...m.quiz.questions]), ...raw.finalExam.questions]
    for (const q of qs) {
      const ans = q.type === 'numeric' ? q.value : q.type === 'true_false' ? q.answer : q.type === 'short_text' ? q.accepted.join(' / ') : (q.options ?? []).filter((o: any) => o.correct).map((o: any) => o.label).join(' + ') || (q.pairs ?? q.items ?? []).map((p: any) => p.left ? `${p.left}→${p.right}` : p.label).join(' | ')
      console.log(`[${q.key}] (${q.type}, d${q.difficulty}, ${q.competency}) ${q.stem.replace(/\n+/g, ' ').slice(0, 160)}  ⇒ ${ans}`)
    }
  }
}
for (const f of readdirSync('content/tests')) {
  const r = standaloneTestSchema.safeParse(JSON.parse(readFileSync(join('content/tests', f), 'utf8')))
  if (!r.success) {
    problemas++
    console.log(`✘ ${f}: ${r.error.issues.slice(0, 5).map((i) => `${i.path.join('.')}: ${i.message}`).join(' | ')}`)
  }
}
console.log(problemas ? `✘ ${problemas} archivo(s) con problemas` : '✓ Todo el contenido cumple el esquema')
process.exit(problemas ? 1 : 0)
