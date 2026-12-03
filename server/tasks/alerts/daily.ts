import { colombiaClock } from '../../../shared/utils/study-plan'
import { evaluarAlertasTempranas } from '../../utils/early-alerts'

/**
 * Tarea programada (cada hora; actúa a las 8:00 a. m. de Colombia, sin depender de la zona horaria del servidor):
 * detecta inactividad, rachas perdidas y bajas de desempeño, y avisa al docente y al acudiente.
 * Con `payload.force` se ejecuta a cualquier hora (pruebas o ejecución manual).
 */
export default defineTask({
  meta: { name: 'alerts:daily', description: 'Alertas tempranas para docentes y acudientes' },
  async run({ payload }): Promise<{ result: unknown }> {
    if (!payload?.force && colombiaClock().time.slice(0, 2) !== '08') return { result: 'fuera de horario' }
    return { result: await evaluarAlertasTempranas() }
  },
})
