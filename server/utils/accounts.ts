import type { H3Event } from 'h3'
import type { z } from 'zod'

/** Valida el cuerpo de la petición con Zod y responde 400 con el primer mensaje legible. */
export async function readValidated<T extends z.ZodType>(event: H3Event, schema: T): Promise<z.infer<T>> {
  const body = await readBody(event).catch(() => ({}))
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    throw createError({
      statusCode: 400,
      statusMessage: issue?.message ?? 'Datos inválidos.',
      data: { field: issue?.path.join('.') },
    })
  }
  return parsed.data
}
