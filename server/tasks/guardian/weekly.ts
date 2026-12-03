import { colombiaClock } from '../../../shared/utils/study-plan'
import { enviarResumenesSemanales } from '../../utils/early-alerts'

/**
 * Tarea programada (cada hora; actúa los domingos a las 6:00 p. m. de Colombia):
 * envía a cada acudiente el resumen semanal de sus estudiantes con una sugerencia para conversar.
 * Con `payload.force` se ejecuta a cualquier hora.
 */
export default defineTask({
  meta: { name: 'guardian:weekly', description: 'Resumen semanal para acudientes' },
  async run({ payload }): Promise<{ result: unknown }> {
    const c = colombiaClock()
    if (!payload?.force && !(c.weekday === 0 && c.time.slice(0, 2) === '18')) return { result: 'fuera de horario' }
    return { result: await enviarResumenesSemanales() }
  },
})
