import { syncGamification } from '../services/gamification'
import { asegurarLiga } from './leagues'
import { getUserRoles } from './roles'

/**
 * Sincroniza la motivación tras un evento de aprendizaje.
 * Un fallo aquí nunca debe impedir guardar el progreso: se registra y se continúa.
 * Si se ganó un logro, se cumplió un reto o se terminó un curso, se envía además una notificación push
 * con la imagen del logro (en el sitio, el aviso animado lo muestra la propia página).
 */
export async function syncRewards(userId: number) {
  try {
    const result = await syncGamification(useDb(), userId)
    notifyRewards(userId, result)
    // Quien suma puntos entra a la liga de la semana (solo estudiantes). Nunca bloquea el progreso.
    if (result.awards.length) joinLeague(userId)
    return result
  } catch (e) {
    console.error('[gamification] error al sincronizar', e)
    return null
  }
}

function joinLeague(userId: number) {
  getUserRoles(userId)
    .then((roles) => (roles.includes('student') ? asegurarLiga(userId) : null))
    .catch((e) => console.error('[ligas] error al inscribir', e instanceof Error ? e.message : e))
}

type SyncResult = Awaited<ReturnType<typeof syncGamification>>

/** Ícono de cada insignia (el mismo que se muestra en el perfil). */
const BADGE_ICON = new Map<string, string>(BADGES.map((b) => [b.code, b.icon]))

function notifyRewards(userId: number, r: SyncResult) {
  const challenges = r.awards.filter((a) => a.code === 'DAILY_CHALLENGE' || a.code === 'WEEKLY_CHALLENGE')
  const course = r.awards.some((a) => a.code === 'COURSE_COMPLETED')
  for (const b of r.newBadges) {
    const icon = BADGE_ICON.get(b.code) ?? 'trophy'
    notifyInBackground([userId], { title: '🏆 ¡Logro desbloqueado!', body: `Ganaste la insignia «${b.name}». Mírala en tu perfil.`, link: '/perfil', image: icon, celebrated: true })
  }
  if (challenges.length) {
    const points = challenges.reduce((s, a) => s + a.points, 0)
    const weekly = challenges.some((a) => a.code === 'WEEKLY_CHALLENGE')
    notifyInBackground([userId], { title: weekly ? '🎯 ¡Reto semanal cumplido!' : '🎯 ¡Reto diario cumplido!', body: `Sumaste ${points} puntos. Sigue así para no perder tu racha.`, link: '/perfil', image: 'reto', celebrated: true })
  }
  if (course && !r.newBadges.length) {
    notifyInBackground([userId], { title: '🎓 ¡Curso completado!', body: 'Tu certificado ya está listo en tu perfil.', link: '/perfil', image: 'trophy', celebrated: true })
  }
}
