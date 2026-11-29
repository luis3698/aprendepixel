import { and, eq, isNull, sql } from 'drizzle-orm'
import { z } from 'zod'
import { appSettings, consents, departments, municipalities, profiles, schools } from '../database/schema'

const querySchema = z.object({
  period: z.enum(['month', 'all']).default('month'),
  metric: z.enum(['points', 'days']).default('points'),
  scope: z.enum(['national', 'department', 'municipality', 'school']).default('national'),
  /** Código DANE del departamento (2) o municipio (5), o id del colegio. Si falta, se usa el del perfil. */
  code: z.string().regex(/^\d{1,12}$/).optional(),
})

type Row = { user_id: number; alias: string; avatar: string | null; value: number; rnk: number; total: number }

/**
 * GET /api/leaderboard — Puntajes destacados con privacidad:
 * - Solo participan perfiles con visibilidad distinta de "privado" Y consentimiento vigente.
 * - "Solo mi colegio" aparece únicamente en el ranking de su colegio.
 * - Si el ámbito tiene menos participantes que el umbral, no se publica (riesgo de identificación).
 * - Solo se devuelven alias y avatar: nunca correo, nombre real, grado ni colegio de cada persona.
 */
export default defineEventHandler(async (event) => {
  const parsed = querySchema.safeParse(getQuery(event))
  if (!parsed.success) throw createError({ statusCode: 400, statusMessage: 'Filtros inválidos.' })
  const q = parsed.data
  const db = useDb()
  const user = await getSessionUser(event)
  const month = colombiaMonth()

  const [setting] = await db.select().from(appSettings).where(eq(appSettings.key, 'leaderboard_min_participants'))
  const minParticipants = Number(setting?.value ?? 5)

  // Perfil propio (para ámbitos por defecto y estado de participación).
  const [mine] = user
    ? await db
        .select({
          visibility: profiles.rankingVisibility,
          schoolId: profiles.schoolId,
          municipalityId: profiles.municipalityId,
          municipalityCode: municipalities.daneCode,
          departmentCode: departments.daneCode,
        })
        .from(profiles)
        .leftJoin(municipalities, eq(municipalities.id, profiles.municipalityId))
        .leftJoin(departments, eq(departments.id, municipalities.departmentId))
        .where(eq(profiles.userId, user.id))
    : []
  const [consent] = user
    ? await db.select({ id: consents.id }).from(consents).where(and(eq(consents.userId, user.id), eq(consents.type, 'ranking_public'), isNull(consents.revokedAt))).limit(1)
    : []

  // Resolver el ámbito.
  let scopeFilter = sql`TRUE`
  let scopeName = 'Colombia'
  // El ranking por colegio incluye perfiles "solo mi colegio": únicamente lo ve un compañero del mismo colegio.
  // Por eso exige sesión y SIEMPRE usa el colegio propio (se ignora cualquier `code` recibido).
  if (q.scope === 'school') {
    if (!user) {
      // Visitante: no se devuelve ningún dato; la interfaz invita a iniciar sesión.
      return { needsScope: true, scope: q.scope, period: q.period, metric: q.metric, entries: [], me: null, participants: 0, hidden: false, minParticipants, scopeName: null, myStatus: 'visitor' as const }
    }
    if (q.code && q.code !== String(mine?.schoolId ?? '')) {
      throw createError({ statusCode: 403, statusMessage: 'Solo puedes ver el ranking de tu propio colegio.' })
    }
  }
  if (q.scope !== 'national') {
    const code =
      q.scope === 'school'
        ? mine?.schoolId ? String(mine.schoolId) : undefined
        : q.code ?? (q.scope === 'department' ? mine?.departmentCode : mine?.municipalityCode)
    if (!code) {
      return { needsScope: true, scope: q.scope, period: q.period, metric: q.metric, entries: [], me: null, participants: 0, hidden: false, minParticipants, scopeName: null }
    }
    if (q.scope === 'department') {
      const [d] = await db.select().from(departments).where(eq(departments.daneCode, code.padStart(2, '0')))
      if (!d) throw createError({ statusCode: 404, statusMessage: 'Departamento no encontrado.' })
      scopeFilter = sql`m.department_id = ${d.id}`
      scopeName = d.name
    } else if (q.scope === 'municipality') {
      const [m] = await db.select({ id: municipalities.id, name: municipalities.name, dep: departments.name }).from(municipalities).innerJoin(departments, eq(departments.id, municipalities.departmentId)).where(eq(municipalities.daneCode, code.padStart(5, '0')))
      if (!m) throw createError({ statusCode: 404, statusMessage: 'Municipio no encontrado.' })
      scopeFilter = sql`p.municipality_id = ${m.id}`
      scopeName = `${m.name}, ${m.dep}`
    } else {
      const [s] = await db.select().from(schools).where(eq(schools.id, Number(code)))
      if (!s) throw createError({ statusCode: 404, statusMessage: 'Colegio no encontrado.' })
      scopeFilter = sql`p.school_id = ${s.id}`
      scopeName = s.name
    }
  }
  const visibilityFilter = q.scope === 'school' ? sql`p.ranking_visibility IN ('school', 'public')` : sql`p.ranking_visibility = 'public'`

  const scoreSubquery =
    q.metric === 'points'
      ? sql`SELECT user_id, SUM(points) AS value, MAX(awarded_at) AS reached FROM point_ledger
            ${q.period === 'month' ? sql`WHERE period_month = ${month}` : sql``} GROUP BY user_id`
      : sql`SELECT user_id, COUNT(*) AS value, MAX(activity_date) AS reached FROM activity_days
            ${q.period === 'month' ? sql`WHERE DATE_FORMAT(activity_date, '%Y-%m') = ${month}` : sql``} GROUP BY user_id`

  const [result] = (await db.execute(sql`
    WITH eligible AS (
      SELECT p.user_id, p.alias, av.code AS avatar
      FROM profiles p
      JOIN users u ON u.id = p.user_id AND u.status = 'active'
      LEFT JOIN avatars av ON av.id = p.avatar_id
      LEFT JOIN municipalities m ON m.id = p.municipality_id
      WHERE ${visibilityFilter}
        AND EXISTS (SELECT 1 FROM consents c WHERE c.user_id = p.user_id AND c.type = 'ranking_public' AND c.revoked_at IS NULL)
        AND ${scopeFilter}
    ),
    scored AS (
      SELECT e.user_id, e.alias, e.avatar, s.value, s.reached
      FROM eligible e JOIN (${scoreSubquery}) s ON s.user_id = e.user_id
      WHERE s.value > 0
    ),
    ranked AS (
      SELECT *, RANK() OVER (ORDER BY value DESC, reached ASC) AS rnk, COUNT(*) OVER () AS total FROM scored
    )
    SELECT user_id, alias, avatar, value, rnk, total FROM ranked
    WHERE rnk <= 50 OR user_id = ${user?.id ?? 0}
    ORDER BY rnk, alias
  `)) as unknown as [Row[]]

  const participants = Number(result[0]?.total ?? 0)
  const hidden = participants > 0 && participants < minParticipants
  const meRow = user ? result.find((r) => r.user_id === user.id) : undefined

  // Por qué el estudiante aparece o no (solo para su propia sesión).
  let myStatus: 'visitor' | 'private' | 'no_consent' | 'school_only' | 'no_points' | 'listed' = 'visitor'
  if (user && mine) {
    if (mine.visibility === 'private') myStatus = 'private'
    else if (!consent) myStatus = 'no_consent'
    else if (mine.visibility === 'school' && q.scope !== 'school') myStatus = 'school_only'
    else myStatus = meRow ? 'listed' : 'no_points'
  }

  return {
    needsScope: false,
    scope: q.scope,
    scopeName,
    period: q.period,
    periodLabel: q.period === 'month' ? new Date(`${month}-15T12:00:00Z`).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }).replace(/^./, (c) => c.toUpperCase()) : 'Histórico',
    metric: q.metric,
    minParticipants,
    participants,
    hidden,
    entries: hidden
      ? []
      : result
          .filter((r) => Number(r.rnk) <= 50)
          .map((r) => ({ rank: Number(r.rnk), alias: r.alias, avatar: r.avatar, value: Number(r.value), isMe: r.user_id === user?.id })),
    me: hidden ? null : meRow ? { rank: Number(meRow.rnk), value: Number(meRow.value) } : null,
    myStatus,
  }
})
