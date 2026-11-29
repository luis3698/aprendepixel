import { z } from 'zod'
import { widgetProblems, widgetSchema } from '../../shared/utils/widgets'

/**
 * Formato de los archivos de contenido: content/courses/<slug>/course.json
 * (las lecciones viven en content/courses/<slug>/lessons/<clave>.md).
 * Cualquier error de formato detiene la importación antes de tocar la base de datos.
 */

const key = z.string().regex(/^[a-z0-9][a-z0-9-]{0,58}$/, 'clave inválida: usa minúsculas, números y guiones')
const md = z.string().trim().min(1)

const base = {
  key,
  stem: md,
  explanation: md,
  hint: md.optional(),
  difficulty: z.number().int().min(1).max(5),
  competency: z.string().optional(),
  points: z.number().int().min(1).max(10).default(1),
  /** Ejercicio interactivo opcional; ver shared/utils/widgets.ts. */
  widget: widgetSchema.optional(),
}

const option = z.object({ key: z.string().regex(/^[a-z0-9]{1,10}$/), label: md.max(500), correct: z.boolean().default(false) })

const questionUnion = z.discriminatedUnion('type', [
  z.object({ ...base, type: z.literal('single_choice'), options: z.array(option).min(2).max(6) }).refine(
    (q) => q.options.filter((o) => o.correct).length === 1,
    'single_choice requiere exactamente 1 opción correcta',
  ),
  z.object({ ...base, type: z.literal('multi_choice'), options: z.array(option).min(3).max(8) }).refine(
    (q) => q.options.some((o) => o.correct) && q.options.some((o) => !o.correct),
    'multi_choice requiere opciones correctas e incorrectas',
  ),
  z.object({ ...base, type: z.literal('true_false'), answer: z.boolean() }),
  z.object({
    ...base,
    type: z.literal('matching'),
    pairs: z.array(z.object({ key: z.string().regex(/^[a-z0-9]{1,10}$/), left: md.max(500), right: md.max(255) })).min(2).max(6),
  }).refine((q) => new Set(q.pairs.map((p) => p.right)).size === q.pairs.length, 'matching: los valores de la derecha deben ser distintos'),
  z.object({
    ...base,
    type: z.literal('ordering'),
    /** Elementos en el ORDEN CORRECTO; la interfaz los muestra mezclados. */
    items: z.array(z.object({ key: z.string().regex(/^[a-z0-9]{1,10}$/), label: md.max(500) })).min(3).max(8),
  }),
  z.object({ ...base, type: z.literal('numeric'), value: z.number(), tolerance: z.number().min(0).default(0), unit: z.string().max(30).optional() }),
  z.object({ ...base, type: z.literal('short_text'), accepted: z.array(z.string().trim().min(1).max(255)).min(1) }),
])

/** Pregunta + coherencia de su ejercicio interactivo con la respuesta. */
export const questionSchema = questionUnion.superRefine((q, ctx) => {
  if (!q.widget) return
  for (const message of widgetProblems(q.widget, q.type, q.type === 'numeric' ? q.value : undefined)) ctx.addIssue({ code: 'custom', message: `${q.key}: ${message}` })
})

const assessment = z.object({
  title: z.string().min(1).max(160),
  passingScorePct: z.number().int().min(0).max(100).default(60),
  timeLimitSeconds: z.number().int().positive().optional(),
  questions: z.array(questionSchema).min(1),
})

export const courseSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]{3,120}$/),
    title: z.string().min(3).max(160),
    summary: z.string().min(10).max(300),
    description: md,
    area: z.enum(['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles']),
    grades: z.array(z.number().int().min(1).max(11)).min(1),
    difficulty: z.number().int().min(1).max(5),
    estimatedMinutes: z.number().int().min(5).max(2000),
    author: z.string().min(2),
    license: z.string().min(2),
    version: z.string().min(1),
    reviewedAt: z.string().date(),
    /** Estado inicial (solo al crear el curso); luego se cambia desde el panel de editores. */
    status: z.enum(['draft', 'review', 'published']).default('published'),
    competencies: z.array(z.string()).default([]),
    prerequisites: z.array(z.string()).default([]),
    objectives: z.array(z.string().min(5).max(300)).min(1).max(10),
    glossary: z.array(z.object({ term: z.string().trim().min(1).max(80), definition: md })).max(40).default([]),
    modules: z
      .array(
        z.object({
          key,
          title: z.string().min(2).max(160),
          summary: z.string().max(300).optional(),
          lessons: z.array(z.object({ key, title: z.string().min(2).max(160), minutes: z.number().int().min(1).max(120), practice: z.array(questionSchema).default([]) })).min(1),
          quiz: assessment.optional(),
        }),
      )
      .min(1),
    finalExam: assessment.optional(),
  })
  .superRefine((c, ctx) => {
    // Claves únicas dentro del curso (módulos, lecciones y preguntas).
    const check = (keys: string[], what: string) => {
      const dup = keys.find((k, i) => keys.indexOf(k) !== i)
      if (dup) ctx.addIssue({ code: 'custom', message: `${what} duplicada: ${dup}` })
    }
    check(c.modules.map((m) => m.key), 'clave de módulo')
    check(c.modules.flatMap((m) => m.lessons.map((l) => l.key)), 'clave de lección')
    check(
      [
        ...c.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.practice), ...(m.quiz?.questions ?? [])]),
        ...(c.finalExam?.questions ?? []),
      ].map((q) => q.key),
      'clave de pregunta',
    )
  })

export type CourseContent = z.infer<typeof courseSchema>
export type QuestionContent = z.infer<typeof questionSchema>

/** Pruebas independientes (sin curso): diagnósticos y simulacros. content/tests/<clave>.json */
export const standaloneTestSchema = z
  .object({
    key: z.string().regex(/^[a-z0-9][a-z0-9-]{2,58}$/),
    type: z.enum(['diagnostic', 'mock_exam']),
    title: z.string().min(3).max(160),
    description: z.string().trim().min(1),
    minGrade: z.number().int().min(1).max(11),
    maxGrade: z.number().int().min(1).max(11),
    timeLimitSeconds: z.number().int().positive().max(14_400).optional(),
    passingScorePct: z.number().int().min(0).max(100).default(0),
    questions: z.array(questionSchema).min(5),
  })
  .refine((t) => t.maxGrade >= t.minGrade, 'maxGrade debe ser mayor o igual a minGrade')
  .refine((t) => t.questions.every((q) => q.competency), 'todas las preguntas deben indicar su competencia (se usa para resultados por área)')
  .refine((t) => new Set(t.questions.map((q) => q.key)).size === t.questions.length, 'claves de pregunta duplicadas')

export type StandaloneTest = z.infer<typeof standaloneTestSchema>

export const pathsFileSchema = z.array(
  z.object({
    slug: z.string().regex(/^[a-z0-9-]{3,120}$/),
    title: z.string().min(3).max(160),
    summary: z.string().min(10).max(300),
    description: z.string().trim().min(1),
    courses: z.array(z.string()).min(1).max(30),
  }),
)

export const competencyFileSchema = z.array(
  z.object({
    code: z.string().min(2).max(60),
    area: z.enum(['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles']),
    name: z.string().min(2).max(200),
    description: z.string().optional(),
    frameworkVersion: z.string().optional(),
  }),
)
