import { sql } from 'drizzle-orm'
import { addDays } from '../../shared/utils/gamification'
import { clasificar, inicioSemana, liga, limitesSemana, resultado, siguienteLiga, TAMANO_GRUPO, zonas, type ResultadoLiga } from '../../shared/utils/leagues'
import { rows } from './admin-stats'
import { notifyInBackground } from './push'

/**
 * Ligas semanales (lado servidor). Un estudiante entra a la liga de la semana al sumar puntos o al abrir /ligas.
 * La semana se cierra el lunes (tarea leagues:weekly) o, si la tarea no corrió, al entrar a la semana siguiente.
 */

type Miembro = { user_id: number; week_start: string; tier: number; cohort: number; result: ResultadoLiga | null }

const lista = (ids: number[]) => sql.join(ids.map((i) => sql`${i}`), sql`, `)

/** Puntos de la semana y momento en que se alcanzó el último, por estudiante. */
async function puntosSemana(ids: number[], lunes: string) {
  if (!ids.length) return new Map<number, { puntos: number; alcanzado: Date | null }>()
  const { desde, hasta } = limitesSemana(lunes)
  const filas = await rows<{ user_id: number; puntos: number; alcanzado: Date | null }>(sql`
    SELECT user_id, SUM(points) AS puntos, MAX(awarded_at) AS alcanzado FROM point_ledger
    WHERE user_id IN (${lista(ids)}) AND awarded_at >= ${desde} AND awarded_at < ${hasta} GROUP BY user_id`)
  return new Map(filas.map((f) => [Number(f.user_id), { puntos: Number(f.puntos), alcanzado: f.alcanzado ? new Date(f.alcanzado) : null }]))
}

/** Cierra (puesto, puntos y resultado) los grupos de una semana ya terminada. Idempotente. */
export async function cerrarSemana(lunes: string, ahora = new Date()) {
  if (ahora < limitesSemana(lunes).hasta) return { grupos: 0 }
  const abiertos = await rows<{ tier: number; cohort: number }>(sql`
    SELECT DISTINCT tier, cohort FROM league_members WHERE week_start = ${lunes} AND result IS NULL`)
  const db = useDb()
  for (const g of abiertos) {
    const miembros = await rows<Miembro>(sql`SELECT user_id, tier, cohort FROM league_members WHERE week_start = ${lunes} AND tier = ${g.tier} AND cohort = ${g.cohort}`)
    const pts = await puntosSemana(miembros.map((m) => Number(m.user_id)), lunes)
    const tabla = clasificar(miembros.map((m) => ({ id: Number(m.user_id), ...(pts.get(Number(m.user_id)) ?? { puntos: 0, alcanzado: null }) })))
    for (const t of tabla) {
      const r = resultado(t.puesto, tabla.length, Number(g.tier), t.puntos)
      await db.execute(sql`UPDATE league_members SET points = ${t.puntos}, final_rank = ${t.puesto}, result = ${r}
        WHERE user_id = ${t.id} AND week_start = ${lunes} AND result IS NULL`)
      if (r === 'sube') {
        const nueva = liga(Number(g.tier) + 1)
        notifyInBackground([t.id], { title: `${nueva.icono} ¡Subiste a la Liga ${nueva.nombre}!`, body: `Quedaste de ${t.puesto}.º con ${t.puntos} puntos. ¡Nueva semana, nuevos rivales!`, link: '/ligas', image: 'trophy', celebrated: true })
      }
    }
  }
  return { grupos: abiertos.length }
}

/** Inscribe al estudiante en la liga de esta semana (si aún no lo está) y devuelve su inscripción. */
export async function asegurarLiga(userId: number, ahora = new Date()): Promise<Miembro> {
  const lunes = inicioSemana(ahora)
  const actual = async () => (await rows<Miembro>(sql`SELECT user_id, DATE_FORMAT(week_start, '%Y-%m-%d') AS week_start, tier, cohort, result FROM league_members WHERE user_id = ${userId} AND week_start = ${lunes}`))[0]
  const ya = await actual()
  if (ya) return ya

  const ultima = async () => (await rows<Miembro>(sql`SELECT user_id, DATE_FORMAT(week_start, '%Y-%m-%d') AS week_start, tier, cohort, result FROM league_members WHERE user_id = ${userId} AND week_start < ${lunes} ORDER BY week_start DESC LIMIT 1`))[0]
  let prev = await ultima()
  if (prev && !prev.result) {
    await cerrarSemana(prev.week_start, ahora)
    prev = await ultima()
  }
  const tier = prev ? siguienteLiga(Number(prev.tier), prev.result) : 0
  const [libre] = await rows<{ cohort: number }>(sql`
    SELECT cohort FROM league_members WHERE week_start = ${lunes} AND tier = ${tier}
    GROUP BY cohort HAVING COUNT(*) < ${TAMANO_GRUPO} ORDER BY cohort LIMIT 1`)
  const [max] = await rows<{ m: number | null }>(sql`SELECT MAX(cohort) AS m FROM league_members WHERE week_start = ${lunes} AND tier = ${tier}`)
  const cohort = libre ? Number(libre.cohort) : Number(max?.m ?? 0) + 1
  await useDb().execute(sql`INSERT IGNORE INTO league_members (user_id, week_start, tier, cohort) VALUES (${userId}, ${lunes}, ${tier}, ${cohort})`)
  return (await actual())!
}

/** Tabla del grupo de liga del estudiante esta semana. Solo muestra el alias de quien lo hizo público. */
export async function tablaLiga(userId: number, ahora = new Date()) {
  const m = await asegurarLiga(userId, ahora)
  const tier = Number(m.tier)
  const miembros = await rows<{ user_id: number; alias: string; avatar: string | null; publico: number }>(sql`
    SELECT lm.user_id, p.alias, av.code AS avatar,
      (p.ranking_visibility = 'public' AND EXISTS (SELECT 1 FROM consents c WHERE c.user_id = p.user_id AND c.type = 'ranking_public' AND c.revoked_at IS NULL)) AS publico
    FROM league_members lm JOIN profiles p ON p.user_id = lm.user_id LEFT JOIN avatars av ON av.id = p.avatar_id
    WHERE lm.week_start = ${m.week_start} AND lm.tier = ${tier} AND lm.cohort = ${m.cohort}`)
  const pts = await puntosSemana(miembros.map((x) => Number(x.user_id)), m.week_start)
  const tabla = clasificar(miembros.map((x) => ({ ...x, id: Number(x.user_id), ...(pts.get(Number(x.user_id)) ?? { puntos: 0, alcanzado: null }) })))
  const z = zonas(tabla.length, tier)
  const prev = (await rows<{ tier: number; result: ResultadoLiga | null; final_rank: number | null; points: number | null }>(sql`
    SELECT tier, result, final_rank, points FROM league_members WHERE user_id = ${userId} AND week_start = ${addDays(m.week_start, -7)}`))[0]

  return {
    liga: { ...liga(tier) },
    semana: { desde: m.week_start, terminaEn: limitesSemana(m.week_start).hasta },
    zonas: z,
    entradas: tabla.map((t) => {
      const yo = t.id === userId
      const visible = yo || !!Number(t.publico)
      return {
        puesto: t.puesto,
        alias: visible ? t.alias : 'Estudiante anónimo',
        avatar: visible ? t.avatar : null,
        puntos: t.puntos,
        yo,
        zona: (t.puesto <= z.suben ? 'sube' : t.puesto > tabla.length - z.bajan ? 'baja' : null) as 'sube' | 'baja' | null,
      }
    }),
    anterior: prev?.result ? { liga: liga(Number(prev.tier)).nombre, resultado: prev.result, puesto: Number(prev.final_rank), puntos: Number(prev.points) } : null,
  }
}
