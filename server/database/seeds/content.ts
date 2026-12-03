/**
 * Importador de contenido educativo (idempotente).
 *   npm run db:seed:content            → importa cursos nuevos o modificados
 *   npm run db:seed:content -- --force → reimporta todo
 *
 * Lee content/competencies.json y content/courses/<slug>/{course.json, lessons/*.md}.
 * Usa claves estables para actualizar sin duplicar; el progreso de lecciones que se mantienen no se pierde.
 */
import 'dotenv/config'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { and, eq, inArray, isNull, ne, notInArray } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'
import { competencyFileSchema, courseSchema, pathsFileSchema, standaloneTestSchema } from '../../content/schema'
import { importCourse, importStandaloneTest, managedByPanel } from '../../content/importer'

const ROOT = 'content'
const force = process.argv.includes('--force')

const makeDb = (pool: mysql.Pool) => drizzle(pool, { schema: s, mode: 'default' })

function loadCourse(dir: string) {
  const raw = readFileSync(join(dir, 'course.json'), 'utf8')
  const parsed = courseSchema.safeParse(JSON.parse(raw))
  if (!parsed.success) {
    const msg = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
    throw new Error(`Formato inválido en ${dir}/course.json:\n${msg}`)
  }
  const course = parsed.data
  const lessonMd = new Map<string, string>()
  for (const m of course.modules) {
    for (const l of m.lessons) {
      const file = join(dir, 'lessons', `${l.key}.md`)
      if (!existsSync(file)) throw new Error(`Falta la lección ${file}`)
      lessonMd.set(l.key, readFileSync(file, 'utf8').trim())
    }
  }
  const hash = createHash('sha256').update(raw).update([...lessonMd.values()].join('\u0000')).digest('hex')
  return { course, lessonMd, hash }
}

async function main() {
  const url = process.env.NUXT_DATABASE_URL
  if (!url) throw new Error('Falta NUXT_DATABASE_URL en .env')
  const pool = mysql.createPool({ uri: url, timezone: 'Z' })
  const db = makeDb(pool)

  // 1. Competencias
  const competencies = competencyFileSchema.parse(JSON.parse(readFileSync(join(ROOT, 'competencies.json'), 'utf8')))
  const areas = new Map((await db.select().from(s.subjectAreas)).map((a) => [a.code, a.id]))
  const [icfes] = await db.select({ id: s.dataSources.id }).from(s.dataSources).where(eq(s.dataSources.code, 'icfes-saber11'))
  for (const c of competencies) {
    const v = { areaId: areas.get(c.area)!, name: c.name, description: c.description ?? null, frameworkVersion: c.frameworkVersion ?? null, sourceId: icfes?.id ?? null }
    await db.insert(s.competencies).values({ code: c.code, ...v }).onDuplicateKeyUpdate({ set: v })
  }
  const competencyIds = new Map((await db.select({ id: s.competencies.id, code: s.competencies.code }).from(s.competencies)).map((c) => [c.code, c.id]))

  // 2. Cursos (se validan TODOS antes de importar alguno)
  const dirs = readdirSync(join(ROOT, 'courses'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(ROOT, 'courses', d.name))
  const loaded = dirs.map(loadCourse)
  const existing = new Map((await db.select({ slug: s.courses.slug, hash: s.courses.contentHash }).from(s.courses)).map((c) => [c.slug, c.hash]))

  // Lo que se edita en el sitio de administración manda: el script no lo sobrescribe.
  const panelCourses = await managedByPanel(db, 'course')
  const panelTests = await managedByPanel(db, 'test')
  const panelPaths = await managedByPanel(db, 'path')
  let imported = 0
  for (const { course, lessonMd, hash } of loaded) {
    if (panelCourses.has(course.slug)) {
      console.log(`  · ${course.slug}: se administra desde /admin (se omite el archivo)`)
      continue
    }
    if (!force && existing.get(course.slug) === hash) continue
    await importCourse(db, course, lessonMd, hash, competencyIds)
    imported++
    console.log(`  ✓ ${course.slug}`)
  }
  // Los cursos que ya no están en los archivos (y no se administran desde /admin) se archivan: salen del catálogo,
  // pero se conservan el progreso, los puntos y los certificados de quienes los tomaron.
  const fileSlugs = loaded.map((l) => l.course.slug)
  const [archived] = await db
    .update(s.courses)
    .set({ status: 'archived' })
    .where(and(notInArray(s.courses.slug, [...fileSlugs, ...panelCourses, '-']), ne(s.courses.status, 'archived')))
  if (archived.affectedRows) console.log(`  · ${archived.affectedRows} curso(s) que ya no están en los archivos quedaron archivados`)

  // Prerrequisitos al final (pueden apuntar a cursos importados en esta misma ejecución).
  const ids = new Map((await db.select({ id: s.courses.id, slug: s.courses.slug }).from(s.courses)).map((c) => [c.slug, c.id]))
  for (const { course } of loaded.filter((l) => !panelCourses.has(l.course.slug))) {
    const courseId = ids.get(course.slug)!
    await db.delete(s.coursePrerequisites).where(eq(s.coursePrerequisites.courseId, courseId))
    const pre = course.prerequisites.map((p) => ({ courseId, prerequisiteCourseId: ids.get(p) })).filter((p) => p.prerequisiteCourseId)
    if (pre.length) await db.insert(s.coursePrerequisites).values(pre as { courseId: number; prerequisiteCourseId: number }[])
  }

  // 3. Pruebas independientes (diagnósticos y simulacros): se validan todas antes de importar.
  const testsDir = join(ROOT, 'tests')
  if (existsSync(testsDir)) {
    const tests = readdirSync(testsDir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const r = standaloneTestSchema.safeParse(JSON.parse(readFileSync(join(testsDir, f), 'utf8')))
        if (!r.success) throw new Error(`Formato inválido en ${f}:\n${r.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')}`)
        return r.data
      })
    for (const t of tests) {
      if (panelTests.has(t.key)) {
        console.log(`  · prueba ${t.key}: se administra desde /admin (se omite el archivo)`)
        continue
      }
      await importStandaloneTest(db, t, competencyIds)
      console.log(`  ✓ prueba ${t.key} (${t.questions.length} preguntas)`)
    }
    // Las pruebas cuyo archivo ya no existe (y que no se administran desde /admin) se despublican; sus intentos se conservan.
    const [hidden] = await db
      .update(s.assessments)
      .set({ isPublished: false })
      .where(
        and(
          isNull(s.assessments.courseId),
          inArray(s.assessments.type, ['diagnostic', 'mock_exam']),
          eq(s.assessments.isPublished, true),
          notInArray(s.assessments.key, [...tests.map((t) => t.key), ...panelTests, '-']),
        ),
      )
    if (hidden.affectedRows) console.log(`  · ${hidden.affectedRows} prueba(s) que ya no están en los archivos quedaron sin publicar`)
  }

  // 4. Rutas de aprendizaje (siempre se sincronizan: son pocas filas).
  const paths = pathsFileSchema.parse(JSON.parse(readFileSync(join(ROOT, 'paths.json'), 'utf8')))
  for (const [i, p] of paths.entries()) {
    if (panelPaths.has(p.slug)) continue
    const missing = p.courses.filter((slug) => !ids.has(slug))
    if (missing.length) throw new Error(`La ruta ${p.slug} referencia cursos inexistentes: ${missing.join(', ')}`)
    const v = { title: p.title, summary: p.summary, descriptionMd: p.description, sortOrder: i + 1, status: 'published' as const }
    await db.insert(s.learningPaths).values({ slug: p.slug, ...v }).onDuplicateKeyUpdate({ set: v })
    const [row] = await db.select({ id: s.learningPaths.id }).from(s.learningPaths).where(eq(s.learningPaths.slug, p.slug))
    await db.delete(s.learningPathCourses).where(eq(s.learningPathCourses.pathId, row!.id))
    await db.insert(s.learningPathCourses).values(p.courses.map((slug, pos) => ({ pathId: row!.id, courseId: ids.get(slug)!, position: pos + 1 })))
  }
  // Se archivan las rutas que ya no están en el archivo, salvo las creadas o editadas en /admin.
  await db.update(s.learningPaths).set({ status: 'archived' }).where(notInArray(s.learningPaths.slug, [...paths.map((p) => p.slug), ...panelPaths, '-']))

  const [[n]] = (await pool.query(`SELECT (SELECT COUNT(*) FROM courses) c, (SELECT COUNT(*) FROM lessons) l, (SELECT COUNT(*) FROM questions WHERE status='published') q`)) as any
  console.log(`✓ Contenido: ${imported} curso(s) importado(s) · total ${n.c} cursos, ${n.l} lecciones, ${n.q} preguntas publicadas`)
  await pool.end()
}

main().catch((e) => {
  console.error(e instanceof Error ? `${e.message.split('\nparams')[0]}\nCausa: ${(e.cause as Error)?.message ?? '-'}` : e)
  process.exit(1)
})
