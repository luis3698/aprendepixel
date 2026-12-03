import { ulid } from 'ulid'
import { z } from 'zod'
import { surveys } from '../../../database/schema'

const preguntaSchema = z.object({
  id: z.string().regex(/^p\d{1,2}$/),
  tipo: z.enum(['nps', 'escala', 'texto']),
  texto: z.string().trim().min(5).max(200),
  opcional: z.boolean().optional(),
})

/** POST /api/admin/surveys — crea una encuesta de satisfacción. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(
    event,
    z.object({
      title: z.string().trim().min(3).max(120),
      intro: z.string().trim().max(255).nullable().optional(),
      audience: z.enum(['all', 'student', 'teacher', 'guardian']),
      questions: z.array(preguntaSchema).min(1).max(10).refine((qs) => new Set(qs.map((q) => q.id)).size === qs.length, 'Hay preguntas repetidas.'),
      endsAt: z.coerce.date().nullable().optional(),
    }),
  )
  const publicId = ulid()
  await useDb().insert(surveys).values({ publicId, title: data.title, intro: data.intro || null, audience: data.audience, questions: data.questions, endsAt: data.endsAt ?? null, createdByUserId: admin.id })
  await audit(event, 'survey.create', 'survey', publicId, `Creó la encuesta «${data.title}»`)
  return { id: publicId }
})
