/**
 * Genera el contenido académico (cursos por grado y área, rutas por grado y simulacros) a partir de las fuentes
 * de scripts/contenido/cursos/<área>/<grado>.mjs y scripts/contenido/pruebas/*.mjs.
 *
 *   npm run content:generar               → escribe content/courses/*, content/paths.json y content/tests/*
 *   npm run content:generar -- --parcial  → permite que falten cursos (mientras se escriben)
 *
 * Después: npm run db:seed:content (importa a la base de datos) y npm run content:check.
 * Los archivos de content/ son el resultado: para cambiar un curso, edita su fuente y vuelve a generar.
 */
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { AREAS, DIFICULTAD_BASE, DIFICULTAD_CURSO, PLAN, totalActividades } from './plan.mjs'
import { rng } from './dsl.mjs'

const AQUI = dirname(fileURLToPath(import.meta.url))
const RAIZ = join(AQUI, '..', '..')
const CONTENT = join(RAIZ, 'content')
const parcial = process.argv.includes('--parcial')
const HOY = '2026-12-02'
const AUTOR = 'Equipo AprendePixel (contenido de demostración)'

const errores = []
const fallar = (msg) => errores.push(msg)

/** Convierte una actividad del formato compacto al formato del archivo de curso. */
function pregunta(item, key, difficulty, competency) {
  if (!item || typeof item !== 'object' || !item.t) throw new Error(`${key}: actividad inválida`)
  const base = {
    key,
    stem: item.stem.trim(),
    explanation: (item.exp ?? '').trim(),
    ...(item.hint ? { hint: item.hint } : {}),
    difficulty: Math.min(5, Math.max(1, item.d ?? difficulty)),
    competency: item.c ?? competency,
    ...(item.widget ? { widget: item.widget } : {}),
  }
  if (!base.explanation) fallar(`${key}: falta la explicación`)
  const r = rng(key)
  const letras = 'abcdefgh'
  switch (item.t) {
    case 'sc': {
      // Las opciones repetidas se descartan (las generadas pueden coincidir); la correcta es siempre la primera.
      const opts = [...new Set(item.opts.map(String))].map((label, i) => ({ label, correct: i === 0 }))
      if (opts.length < 2) fallar(`${key}: necesita al menos dos opciones distintas`)
      return { ...base, type: 'single_choice', options: r.shuffle(opts).map((o, i) => ({ key: letras[i], label: o.label, ...(o.correct ? { correct: true } : {}) })) }
    }
    case 'mc': {
      if (!item.ok.length || !item.bad.length) fallar(`${key}: la selección múltiple necesita opciones correctas e incorrectas`)
      const opts = [...item.ok.map((l) => ({ label: String(l), correct: true })), ...item.bad.map((l) => ({ label: String(l), correct: false }))]
      return { ...base, type: 'multi_choice', options: r.shuffle(opts).map((o, i) => ({ key: letras[i], label: o.label, ...(o.correct ? { correct: true } : {}) })) }
    }
    case 'tf':
      return { ...base, type: 'true_false', answer: item.answer }
    case 'num':
      return { ...base, type: 'numeric', value: Math.round(item.value * 1e4) / 1e4, tolerance: item.tol ?? 0, ...(item.unit ? { unit: item.unit } : {}) }
    case 'short':
      return { ...base, type: 'short_text', accepted: item.accepted }
    case 'match':
      if (new Set(item.pairs.map((p) => p[1])).size !== item.pairs.length) fallar(`${key}: al emparejar, las opciones de la derecha deben ser distintas`)
      return { ...base, type: 'matching', pairs: item.pairs.map(([left, right], i) => ({ key: `p${i + 1}`, left, right })) }
    case 'ord':
      return { ...base, type: 'ordering', items: item.items.map((label, i) => ({ key: `i${i + 1}`, label })) }
    default:
      throw new Error(`${key}: tipo desconocido ${item.t}`)
  }
}

/** Las actividades pueden ser una lista o una función (r, n) => lista (actividades generadas, p. ej. en matemáticas). */
function resolver(fuente, n, semilla) {
  if (typeof fuente === 'function') return fuente(rng(semilla), n)
  return fuente ?? []
}

function generarCurso(area, g, def) {
  const plan = PLAN[g]
  const slug = `${area.code}-${g}`
  const comp = def.c ?? `${area.comp}-1`
  const base = DIFICULTAD_BASE[g]
  if (def.modules.length !== plan.modulos) fallar(`${slug}: tiene ${def.modules.length} módulos y el plan pide ${plan.modulos}`)
  const usadas = new Set()
  const modules = def.modules.map((m) => {
    if (m.lessons.length !== plan.lecciones) fallar(`${slug}/${m.key}: tiene ${m.lessons.length} lecciones y el plan pide ${plan.lecciones}`)
    const lessons = m.lessons.map((l) => {
      const items = resolver(l.items, plan.practica, `${slug}:${l.key}`)
      if (items.length !== plan.practica) fallar(`${slug}/${l.key}: tiene ${items.length} prácticas y el plan pide ${plan.practica}`)
      return {
        key: l.key,
        title: l.title,
        minutes: l.minutes ?? plan.minutos,
        md: l.md,
        practice: items.map((it, i) => pregunta(it, `${l.key}-${i + 1}`, base, l.c ?? m.c ?? comp)),
      }
    })
    const reto = resolver(m.quiz, plan.reto, `${slug}:${m.key}:reto`)
    if (reto.length !== plan.reto) fallar(`${slug}/${m.key}: el reto tiene ${reto.length} preguntas y el plan pide ${plan.reto}`)
    return {
      key: m.key,
      title: m.title,
      ...(m.summary ? { summary: m.summary } : {}),
      lessons: lessons.map(({ md, ...l }) => l),
      quiz: {
        title: `Reto del módulo: ${m.title}`,
        passingScorePct: 60,
        questions: reto.map((it, i) => pregunta(it, `${m.key}-r${i + 1}`, base + (i >= reto.length / 2 ? 1 : 0), m.c ?? comp)),
      },
      _md: lessons.map((l) => [l.key, l.md]),
    }
  })
  const final = resolver(def.final, plan.final, `${slug}:final`)
  if (final.length !== plan.final) fallar(`${slug}: la evaluación final tiene ${final.length} preguntas y el plan pide ${plan.final}`)
  const finalQs = final.map((it, i) => pregunta(it, `final-${i + 1}`, base + (i >= final.length / 2 ? 1 : 0), comp))

  // Claves únicas y lecciones con texto.
  for (const m of modules) {
    for (const [k, md] of m._md) {
      if (!md || md.trim().length < 80) fallar(`${slug}/${k}: la lección necesita un texto más completo`)
      if (usadas.has(k)) fallar(`${slug}: clave de lección repetida ${k}`)
      usadas.add(k)
    }
  }
  const allQs = [...modules.flatMap((m) => [...m.lessons.flatMap((l) => l.practice), ...m.quiz.questions]), ...finalQs]
  const competencies = [...new Set(allQs.map((q) => q.competency))].sort()
  const minutos = modules.reduce((s, m) => s + m.lessons.reduce((t, l) => t + l.minutes, 0) + 5, 0) + 10

  const course = {
    slug,
    title: `${area.nombre} ${g}.º: ${def.tema}`,
    summary: def.summary,
    description: `${def.description.trim()}\n\nBasado en los **Derechos Básicos de Aprendizaje (DBA)** y los **Estándares Básicos de Competencias** del Ministerio de Educación Nacional para ${area.referente} de **${g}.º**. Tiene ${allQs.length} actividades.`,
    area: area.code,
    grades: [g],
    difficulty: DIFICULTAD_CURSO[g],
    estimatedMinutes: minutos,
    author: AUTOR,
    license: 'Todos los derechos reservados',
    version: '2.0.0',
    reviewedAt: HOY,
    status: 'published',
    competencies,
    prerequisites: g > 1 ? [`${area.code}-${g - 1}`] : [],
    objectives: def.objectives,
    glossary: (def.glossary ?? []).map(([term, definition]) => ({ term, definition })),
    modules: modules.map(({ _md, ...m }) => m),
    finalExam: { title: `Evaluación final: ${area.nombre} ${g}.º`, passingScorePct: 70, questions: finalQs },
  }
  if (allQs.length !== totalActividades(g)) fallar(`${slug}: ${allQs.length} actividades en vez de ${totalActividades(g)}`)
  return { course, lessons: modules.flatMap((m) => m._md) }
}

function escribirCurso({ course, lessons }) {
  const dir = join(CONTENT, 'courses', course.slug)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(join(dir, 'lessons'), { recursive: true })
  writeFileSync(join(dir, 'course.json'), JSON.stringify(course, null, 2) + '\n')
  for (const [k, md] of lessons) writeFileSync(join(dir, 'lessons', `${k}.md`), md.trim() + '\n')
}

/**
 * Prueba independiente (simulacro o diagnóstico). Las preguntas se listan en orden; las claves las pone su fuente.
 * Una pregunta con `grupo: k` abre un bloque de k preguntas que comparten el texto de su enunciado: se le antepone
 * «Responda las preguntas N a M…» con la numeración real. Las preguntas ya en formato final (con `type`) se copian.
 */
function generarPrueba(def) {
  const usadas = new Set()
  const questions = def.questions.map(({ key, grupo, ...it }, i) => {
    if (!key) throw new Error(`${def.key}: cada pregunta de un simulacro necesita su clave`)
    if (usadas.has(key)) fallar(`${def.key}: clave repetida ${key}`)
    usadas.add(key)
    const n = i + 1
    const encabezado = !grupo ? '' : grupo === 1 ? `**Responda la pregunta ${n} de acuerdo con la siguiente información.**\n\n` : `**Responda las preguntas ${n} a ${n + grupo - 1} de acuerdo con la siguiente información.**\n\n`
    const conStem = { ...it, stem: encabezado + it.stem.trim() }
    if (it.type) return { key, ...conStem }
    return pregunta(conStem, key, it.d ?? 3, it.c)
  })
  for (const q of questions) if (!q.competency) fallar(`${def.key}/${q.key}: falta la competencia`)
  if (def.esperadas && questions.length !== def.esperadas) fallar(`${def.key}: ${questions.length} preguntas en vez de ${def.esperadas}`)
  const { questions: _q, esperadas: _e, ...rest } = def
  return { ...rest, questions }
}

async function main() {
  const generados = []
  for (const area of AREAS) {
    for (let g = 1; g <= 11; g++) {
      const file = join(AQUI, 'cursos', area.code, `${g}.mjs`)
      if (!existsSync(file)) {
        if (!parcial) fallar(`Falta la fuente ${area.code}/${g}.mjs`)
        continue
      }
      const def = (await import(pathToFileURL(file).href)).default
      try {
        generados.push(generarCurso(area, g, def))
      } catch (e) {
        fallar(`${area.code}-${g}: ${e.message}`)
      }
    }
  }

  const pruebas = []
  const dirPruebas = join(AQUI, 'pruebas')
  if (existsSync(dirPruebas)) {
    for (const f of readdirSync(dirPruebas).filter((x) => x.endsWith('.mjs') && !x.startsWith('_')).sort()) {
      const mod = await import(pathToFileURL(join(dirPruebas, f)).href)
      for (const def of [mod.default].flat()) pruebas.push(generarPrueba(def))
    }
  }

  if (errores.length) {
    console.error(`✘ ${errores.length} problema(s):\n` + errores.map((e) => `  - ${e}`).join('\n'))
    process.exit(1)
  }

  for (const c of generados) escribirCurso(c)
  for (const t of pruebas) writeFileSync(join(CONTENT, 'tests', `${t.key}.json`), JSON.stringify(t, null, 1) + '\n')

  // Rutas: una por grado con sus cinco áreas, en orden.
  const slugs = new Set(generados.map((c) => c.course.slug))
  const rutas = []
  for (let g = 1; g <= 11; g++) {
    const cursos = AREAS.map((a) => `${a.code}-${g}`).filter((s) => slugs.has(s))
    if (!cursos.length) continue
    rutas.push({
      slug: `grado-${g}`,
      title: `Grado ${g}.º`,
      summary: `Los cursos de ${g}.º en las cinco áreas: lectura, matemáticas, sociales, ciencias naturales e inglés.`,
      description: `Una ruta para **${g}.º** con un curso por área. Cada curso sigue los referentes del Ministerio de Educación Nacional para este grado${g > 1 ? ` y continúa lo aprendido en ${g - 1}.º` : ''}. Puedes tomarlos en el orden que prefieras.`,
      courses: cursos,
    })
  }
  const saber = [9, 10, 11].flatMap((g) => AREAS.map((a) => `${a.code}-${g}`)).filter((s) => slugs.has(s))
  if (saber.length) {
    rutas.push({
      slug: 'rumbo-a-saber-11',
      title: 'Rumbo a Saber 11',
      summary: 'Los cursos de 9.º, 10.º y 11.º de las cinco áreas para prepararte de forma gradual para Saber 11.',
      description: 'Una ruta de **9.º a 11.º** que recorre Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés. Complétala con los simulacros. Es práctica de preparación: **no es material oficial del ICFES** ni predice resultados.',
      courses: saber,
    })
  }
  writeFileSync(join(CONTENT, 'paths.json'), JSON.stringify(rutas, null, 2) + '\n')

  const total = generados.reduce((s, c) => s + totalActividades(c.course.grades[0]), 0)
  console.log(`✓ ${generados.length} curso(s) · ${total} actividades · ${rutas.length} ruta(s) · ${pruebas.length} prueba(s)`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
