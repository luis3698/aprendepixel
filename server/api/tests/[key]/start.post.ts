import { and, desc, eq } from 'drizzle-orm'
import { ulid } from 'ulid'
import { assessmentAttempts } from '../../../database/schema'

/**
 * POST /api/tests/:key/start — inicia (o reanuda) un intento. El servidor guarda la hora de inicio:
 * el tiempo se controla en el servidor, no en el navegador.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const t = await getStandaloneTest(getRouterParam(event, 'key') ?? '', event)
  const db = useDb()
  const now = new Date()
  const limitMs = (t.timeLimitSeconds ?? 0) * 1000

  // Reanudar un intento en curso que aún tenga tiempo (p. ej. si recargó la página).
  const [open] = await db
    .select()
    .from(assessmentAttempts)
    .where(and(eq(assessmentAttempts.userId, user.id), eq(assessmentAttempts.assessmentId, t.id), eq(assessmentAttempts.status, 'in_progress')))
    .orderBy(desc(assessmentAttempts.startedAt))
    .limit(1)
  const stillValid = open && (!limitMs || now.getTime() - open.startedAt.getTime() < limitMs)

  let attempt = stillValid ? open : undefined
  if (!attempt) {
    const publicId = ulid()
    await db.insert(assessmentAttempts).values({ publicId, userId: user.id, assessmentId: t.id, status: 'in_progress', startedAt: now, scoringVersion: SCORING_VERSION })
    ;[attempt] = await db.select().from(assessmentAttempts).where(eq(assessmentAttempts.publicId, publicId))
  }

  return {
    attemptId: attempt!.publicId,
    startedAt: attempt!.startedAt,
    deadline: limitMs ? new Date(attempt!.startedAt.getTime() + limitMs) : null,
    serverNow: now,
    resumed: !!stillValid,
  }
})
