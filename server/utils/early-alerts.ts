import { sql, type SQL } from 'drizzle-orm'
import { alertaReciente, detectarAlertas, ETIQUETA_ALERTA, sugerenciaConversacion, textoResumen, type ResumenSemanal, type TipoAlerta } from '../../shared/utils/alerts'
import { addDays, colombiaDate } from '../../shared/utils/gamification'
import { studentAlerts } from '../database/schema'
import { rows } from './admin-stats'
import { sendPush } from './push'

/**
 * Alertas tempranas y resumen semanal al acudiente (lado servidor).
 * Solo se evalúa a estudiantes que tienen a alguien que los acompañe: un docente (grupo activo) o un acudiente vinculado.
 */

const lista = (ids: number[]) => sql.join(ids.map((i) => sql`${i}`), sql`, `)

/** Estudiantes acompañados (en un grupo activo o con acudiente) con su alias. */
async function estudiantesAcompanados() {
  return rows<{ user_id: number; alias: string }>(sql`
    SELECT u.id AS user_id, p.alias
    FROM users u JOIN profiles p ON p.user_id = u.id
    WHERE u.status = 'active' AND (
      EXISTS (SELECT 1 FROM class_group_members m JOIN class_groups g ON g.id = m.group_id WHERE m.student_user_id = u.id AND g.archived_at IS NULL)
      OR EXISTS (SELECT 1 FROM guardian_links l WHERE l.student_user_id = u.id AND l.status = 'active'))`)
}

/** Aciertos por estudiante en un rango de fechas (pruebas + práctica adaptativa). */
async function aciertos(ids: number[], desde: Date, hasta: Date) {
  const filas = await rows<{ user_id: number; correct: number; total: number }>(sql`
    SELECT x.user_id, SUM(x.is_correct) AS correct, COUNT(*) AS total FROM (
      SELECT at.user_id, aa.is_correct FROM attempt_answers aa JOIN assessment_attempts at ON at.id = aa.attempt_id
      WHERE at.user_id IN (${lista(ids)}) AND aa.answered_at >= ${desde} AND aa.answered_at < ${hasta}
      UNION ALL
      SELECT ad.user_id, ad.is_correct FROM adaptive_answers ad
      WHERE ad.user_id IN (${lista(ids)}) AND ad.answered_at >= ${desde} AND ad.answered_at < ${hasta}
    ) x GROUP BY x.user_id`)
  return new Map(filas.map((f) => [Number(f.user_id), { correct: Number(f.correct), total: Number(f.total) }]))
}

/** Quién acompaña a cada estudiante: docentes (con el grupo) y acudientes. */
async function acompanantes(ids: number[]) {
  const docentes = await rows<{ student: number; teacher: number; group_public_id: string }>(sql`
    SELECT m.student_user_id AS student, g.teacher_user_id AS teacher, g.public_id AS group_public_id
    FROM class_group_members m JOIN class_groups g ON g.id = m.group_id
    WHERE g.archived_at IS NULL AND m.student_user_id IN (${lista(ids)})`)
  const acudientes = await rows<{ student: number; guardian: number }>(sql`
    SELECT student_user_id AS student, guardian_user_id AS guardian FROM guardian_links
    WHERE status = 'active' AND student_user_id IN (${lista(ids)})`)
  return { docentes, acudientes }
}

type Aviso = { alias: string; tipo: TipoAlerta; mensaje: string }

/** Una notificación por persona con todas sus alertas del día. */
async function notificar(destinos: Map<number, { avisos: Aviso[]; link: string }>) {
  let enviadas = 0
  for (const [userId, { avisos, link }] of destinos) {
    const body =
      avisos.length === 1
        ? `${avisos[0]!.alias}: ${avisos[0]!.mensaje}`
        : `${avisos.length} alertas: ${avisos.map((a) => `${a.alias} (${ETIQUETA_ALERTA[a.tipo].toLowerCase()})`).join(', ')}.`
    const r = await sendPush([userId], { title: '⚠️ Alerta temprana', body: body.slice(0, 230), link }).catch(() => null)
    if (r?.delivered) enviadas++
  }
  return enviadas
}

/** Evalúa las alertas de todos los estudiantes acompañados, las guarda y avisa a docentes y acudientes. */
export async function evaluarAlertasTempranas(ahora = new Date()) {
  const estudiantes = await estudiantesAcompanados()
  if (!estudiantes.length) return { evaluados: 0, alertas: 0, notificaciones: 0 }
  const ids = estudiantes.map((e) => Number(e.user_id))
  const hoy = colombiaDate(ahora)
  const dia = 86_400_000

  const dias = await rows<{ user_id: number; d: string }>(sql`
    SELECT user_id, DATE_FORMAT(activity_date, '%Y-%m-%d') AS d FROM activity_days
    WHERE user_id IN (${lista(ids)}) AND activity_date >= ${addDays(hoy, -60)}`)
  const reciente = await aciertos(ids, new Date(ahora.getTime() - 14 * dia), ahora)
  const previo = await aciertos(ids, new Date(ahora.getTime() - 42 * dia), new Date(ahora.getTime() - 14 * dia))
  const ultimos = await rows<{ student_user_id: number; kind: TipoAlerta; last: Date }>(sql`
    SELECT student_user_id, kind, MAX(created_at) AS last FROM student_alerts
    WHERE student_user_id IN (${lista(ids)}) AND created_at >= ${new Date(ahora.getTime() - 8 * dia)}
    GROUP BY student_user_id, kind`)

  const nuevas: { studentUserId: number; kind: TipoAlerta; message: string }[] = []
  const sinDatos = { correct: 0, total: 0 }
  for (const e of estudiantes) {
    const id = Number(e.user_id)
    const alertas = detectarAlertas({
      hoy,
      dias: dias.filter((d) => Number(d.user_id) === id).map((d) => d.d),
      reciente: reciente.get(id) ?? sinDatos,
      previo: previo.get(id) ?? sinDatos,
    })
    for (const a of alertas) {
      const u = ultimos.find((x) => Number(x.student_user_id) === id && x.kind === a.tipo)
      if (alertaReciente(u ? new Date(u.last) : null, ahora)) continue
      nuevas.push({ studentUserId: id, kind: a.tipo, message: a.mensaje })
    }
  }
  if (!nuevas.length) return { evaluados: ids.length, alertas: 0, notificaciones: 0 }
  await useDb().insert(studentAlerts).values(nuevas)

  // Agrupa por destinatario: docentes (enlace a su grupo) y acudientes (enlace a /acudiente).
  const alias = new Map(estudiantes.map((e) => [Number(e.user_id), e.alias]))
  const { docentes, acudientes } = await acompanantes([...new Set(nuevas.map((n) => n.studentUserId))])
  const destinos = new Map<number, { avisos: Aviso[]; link: string }>()
  const agregar = (userId: number, link: string, n: (typeof nuevas)[number]) => {
    const d = destinos.get(userId) ?? { avisos: [], link }
    if (d.link !== link) d.link = link.startsWith('/docente') ? '/docente' : d.link
    if (!d.avisos.some((a) => a.alias === alias.get(n.studentUserId) && a.tipo === n.kind)) d.avisos.push({ alias: alias.get(n.studentUserId) ?? 'Un estudiante', tipo: n.kind, mensaje: n.message })
    destinos.set(userId, d)
  }
  for (const n of nuevas) {
    for (const d of docentes.filter((x) => Number(x.student) === n.studentUserId)) agregar(Number(d.teacher), `/docente/grupos/${d.group_public_id}`, n)
    for (const a of acudientes.filter((x) => Number(x.student) === n.studentUserId)) agregar(Number(a.guardian), '/acudiente', n)
  }
  return { evaluados: ids.length, alertas: nuevas.length, notificaciones: await notificar(destinos) }
}

export type AlertaVista = { studentId: string; alias: string; kind: TipoAlerta; message: string; createdAt: Date }

/** Alertas de los últimos `dias` días de un conjunto de estudiantes (filtro SQL sobre users u). */
export async function alertasRecientes(filtro: SQL, dias = 14): Promise<AlertaVista[]> {
  const filas = await rows<{ public_id: string; alias: string; kind: TipoAlerta; message: string; created_at: Date }>(sql`
    SELECT u.public_id, p.alias, a.kind, a.message, a.created_at
    FROM student_alerts a JOIN users u ON u.id = a.student_user_id JOIN profiles p ON p.user_id = u.id
    WHERE ${filtro} AND a.created_at >= ${new Date(Date.now() - dias * 86_400_000)}
    ORDER BY a.created_at DESC LIMIT 50`)
  return filas.map((f) => ({ studentId: f.public_id, alias: f.alias, kind: f.kind, message: f.message, createdAt: new Date(f.created_at) }))
}

/** Resumen de los últimos 7 días (hasta hoy, fecha de Colombia) de un estudiante. */
export async function resumenSemanal(userId: number, ahora = new Date()): Promise<ResumenSemanal & { sugerencia: string; desde: string; hasta: string }> {
  const hasta = colombiaDate(ahora)
  const desde = addDays(hasta, -6)
  const inicio = new Date(ahora.getTime() - 7 * 86_400_000)
  const [[d], [l], logros, pruebas] = await Promise.all([
    rows<{ n: number }>(sql`SELECT COUNT(*) AS n FROM activity_days WHERE user_id = ${userId} AND activity_date BETWEEN ${desde} AND ${hasta}`),
    rows<{ n: number }>(sql`SELECT COUNT(*) AS n FROM lesson_progress WHERE user_id = ${userId} AND status = 'completed' AND completed_at >= ${inicio}`),
    rows<{ name: string }>(sql`SELECT b.name FROM user_badges ub JOIN badges b ON b.id = ub.badge_id WHERE ub.user_id = ${userId} AND ub.awarded_at >= ${inicio} ORDER BY ub.awarded_at`),
    rows<{ title: string; score: number; max_score: number }>(sql`
      SELECT a.title, t.score, t.max_score FROM assessment_attempts t JOIN assessments a ON a.id = t.assessment_id
      WHERE t.user_id = ${userId} AND t.status = 'submitted' AND t.submitted_at >= ${inicio} ORDER BY t.submitted_at DESC LIMIT 5`),
  ])
  const r: ResumenSemanal = {
    diasEstudiados: Number(d?.n ?? 0),
    lecciones: Number(l?.n ?? 0),
    logros: logros.map((x) => x.name),
    pruebas: pruebas.map((p) => ({ titulo: p.title, pct: p.max_score ? Math.round((Number(p.score) / Number(p.max_score)) * 100) : 0 })),
  }
  return { ...r, sugerencia: sugerenciaConversacion(r), desde, hasta }
}

/** Envía a cada acudiente el resumen semanal de cada estudiante vinculado. */
export async function enviarResumenesSemanales(ahora = new Date()) {
  const vinculos = await rows<{ guardian: number; student: number; alias: string }>(sql`
    SELECT l.guardian_user_id AS guardian, l.student_user_id AS student, p.alias
    FROM guardian_links l JOIN users u ON u.id = l.student_user_id JOIN profiles p ON p.user_id = u.id
    WHERE l.status = 'active' AND u.status = 'active'`)
  let enviadas = 0
  for (const v of vinculos) {
    const r = await resumenSemanal(Number(v.student), ahora)
    const res = await sendPush([Number(v.guardian)], { title: '📬 Resumen de la semana', body: `${textoResumen(v.alias, r)} ${r.sugerencia}`.slice(0, 230), link: '/acudiente' }).catch(() => null)
    if (res?.delivered) enviadas++
  }
  return { vinculos: vinculos.length, enviadas }
}
