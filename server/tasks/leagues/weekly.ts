import { addDays } from '../../../shared/utils/gamification'
import { inicioSemana } from '../../../shared/utils/leagues'
import { colombiaClock } from '../../../shared/utils/study-plan'
import { cerrarSemana } from '../../utils/leagues'

/**
 * Tarea programada (cada hora; actúa los lunes a las 0:00 de Colombia): cierra la semana anterior de las ligas,
 * guarda puestos y resultados y felicita a quienes suben. Con `payload.force` se ejecuta a cualquier hora.
 */
export default defineTask({
  meta: { name: 'leagues:weekly', description: 'Cierre semanal de las ligas' },
  async run({ payload }): Promise<{ result: unknown }> {
    const c = colombiaClock()
    if (!payload?.force && !(c.weekday === 1 && c.time.slice(0, 2) === '00')) return { result: 'fuera de horario' }
    return { result: await cerrarSemana(addDays(inicioSemana(), -7)) }
  },
})
