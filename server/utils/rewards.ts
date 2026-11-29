import { syncGamification } from '../services/gamification'

/**
 * Sincroniza la motivación tras un evento de aprendizaje.
 * Un fallo aquí nunca debe impedir guardar el progreso: se registra y se continúa.
 */
export async function syncRewards(userId: number) {
  try {
    return await syncGamification(useDb(), userId)
  } catch (e) {
    console.error('[gamification] error al sincronizar', e)
    return null
  }
}
