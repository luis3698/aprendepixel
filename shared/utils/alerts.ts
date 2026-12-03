/**
 * Alertas tempranas: reglas puras para detectar a tiempo a un estudiante que se está desconectando.
 * Las evalúa una tarea diaria y avisan al docente (de sus grupos) y al acudiente vinculado.
 */

export type TipoAlerta = 'inactividad' | 'racha' | 'desempeno'

export const ALERTA_REGLAS = {
  /** Días sin estudiar para la alerta de inactividad. */
  diasInactividad: 5,
  /** Racha mínima (días) que debe haberse perdido para avisar. */
  rachaMinima: 3,
  /** Ventana (días sin estudiar) en la que se avisa de la racha perdida: antes de que sea inactividad. */
  rachaPerdidaDesde: 2,
  /** Caída mínima en puntos porcentuales de aciertos (2 semanas recientes vs. 4 anteriores). */
  caidaDesempeno: 15,
  /** Respuestas mínimas en cada periodo para comparar el desempeño. */
  minRespuestas: 8,
  /** Días entre dos alertas del mismo tipo para el mismo estudiante. */
  diasEntreAvisos: 7,
} as const

export const ETIQUETA_ALERTA: Record<TipoAlerta, string> = {
  inactividad: 'Sin estudiar',
  racha: 'Perdió su racha',
  desempeno: 'Bajó su desempeño',
}

export type Alerta = { tipo: TipoAlerta; mensaje: string }

type Conteo = { correct: number; total: number }

const diaNum = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000)

/** Racha (días consecutivos) que termina en la fecha más reciente. */
export function rachaFinal(diasOrdenados: string[]): number {
  let n = 0
  for (let i = diasOrdenados.length - 1; i >= 0; i--) {
    if (i === diasOrdenados.length - 1 || diaNum(diasOrdenados[i + 1]!) - diaNum(diasOrdenados[i]!) === 1) n++
    else break
  }
  return n
}

/**
 * Detecta las alertas de un estudiante.
 * - Inactividad: estudió alguna vez y lleva `diasInactividad` o más días sin hacerlo.
 * - Racha: tenía una racha de `rachaMinima`+ días y lleva entre 2 y 4 días sin estudiar.
 * - Desempeño: sus aciertos de las últimas 2 semanas bajaron `caidaDesempeno`+ puntos frente a las 4 anteriores.
 */
export function detectarAlertas(input: { hoy: string; dias: string[]; reciente: Conteo; previo: Conteo }): Alerta[] {
  const R = ALERTA_REGLAS
  const dias = [...new Set(input.dias)].filter((d) => d <= input.hoy).sort()
  const alertas: Alerta[] = []
  const ultimo = dias.at(-1)
  if (ultimo) {
    const sin = diaNum(input.hoy) - diaNum(ultimo)
    if (sin >= R.diasInactividad) {
      alertas.push({ tipo: 'inactividad', mensaje: `Lleva ${sin} días sin estudiar.` })
    } else if (sin >= R.rachaPerdidaDesde) {
      const racha = rachaFinal(dias)
      if (racha >= R.rachaMinima) alertas.push({ tipo: 'racha', mensaje: `Perdió una racha de ${racha} días (lleva ${sin} días sin estudiar).` })
    }
  }
  const { reciente, previo } = input
  if (reciente.total >= R.minRespuestas && previo.total >= R.minRespuestas) {
    const antes = Math.round((previo.correct / previo.total) * 100)
    const ahora = Math.round((reciente.correct / reciente.total) * 100)
    if (antes - ahora >= R.caidaDesempeno) alertas.push({ tipo: 'desempeno', mensaje: `Sus aciertos bajaron de ${antes}% a ${ahora}% en las últimas dos semanas.` })
  }
  return alertas
}

/** ¿Ya se avisó este tipo de alerta hace menos de `diasEntreAvisos`? */
export function alertaReciente(ultimoAviso: Date | null, ahora: Date): boolean {
  return !!ultimoAviso && ahora.getTime() - ultimoAviso.getTime() < ALERTA_REGLAS.diasEntreAvisos * 86_400_000
}

export type ResumenSemanal = {
  diasEstudiados: number
  lecciones: number
  logros: string[]
  pruebas: { titulo: string; pct: number }[]
}

/** Sugerencia de conversación para el acudiente según cómo le fue al estudiante en la semana. */
export function sugerenciaConversacion(r: ResumenSemanal): string {
  if (r.diasEstudiados === 0) return 'Esta semana no estudió. Pregúntale qué le cuesta y acuerden un horario corto (15 minutos) para retomar.'
  if (r.logros.length) return `Celebra ${r.logros.length === 1 ? 'su logro' : 'sus logros'} de la semana y pídele que te cuente qué aprendió.`
  const baja = r.pruebas.find((p) => p.pct < 60)
  if (baja) return `En "${baja.titulo}" obtuvo ${baja.pct}%. Pregúntale qué preguntas le parecieron difíciles, sin presionar.`
  if (r.diasEstudiados >= 5) return '¡Estudió casi todos los días! Reconoce su constancia: es lo que más ayuda a aprender.'
  return `Estudió ${r.diasEstudiados} ${r.diasEstudiados === 1 ? 'día' : 'días'}. Propónganse sumar uno más la próxima semana; pídele que te enseñe algo que aprendió.`
}

/** Texto corto de la notificación del resumen semanal. */
export function textoResumen(alias: string, r: ResumenSemanal): string {
  const partes = [`${r.diasEstudiados}/7 días`, `${r.lecciones} ${r.lecciones === 1 ? 'lección' : 'lecciones'}`]
  if (r.logros.length) partes.push(`${r.logros.length} ${r.logros.length === 1 ? 'logro' : 'logros'}`)
  return `${alias}: ${partes.join(' · ')}.`
}
