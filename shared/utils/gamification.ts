/**
 * Reglas de motivación PUBLICADAS (se muestran tal cual en /puntajes y /ayuda).
 * Funciones puras: se usan en servidor e interfaz y se prueban con Vitest.
 */

// ---------- Fechas (Colombia, UTC−5 sin horario de verano) ----------

const CO_OFFSET_MS = 5 * 60 * 60 * 1000

/** Fecha local de Colombia "AAAA-MM-DD" para un instante. */
export const colombiaDate = (d: Date = new Date()) => new Date(d.getTime() - CO_OFFSET_MS).toISOString().slice(0, 10)

/** Mes "AAAA-MM" en hora de Colombia. */
export const colombiaMonth = (d: Date = new Date()) => colombiaDate(d).slice(0, 7)

const dayNumber = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000)
export const addDays = (iso: string, n: number) => new Date((dayNumber(iso) + n) * 86_400_000).toISOString().slice(0, 10)
export const daysBetween = (a: string, b: string) => dayNumber(b) - dayNumber(a)

/** Semana ISO "AAAA-Www" (las semanas empiezan el lunes). */
export function isoWeek(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`)
  const dayNum = d.getUTCDay() || 7 // lunes = 1 … domingo = 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum) // jueves de esa semana define el año ISO
  const year = d.getUTCFullYear()
  const week = Math.ceil(((d.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7)
  return `${year}-W${String(week).padStart(2, '0')}`
}

// ---------- Racha ----------

export const STREAK_RULES = {
  qualifying: 'Un día cuenta cuando completas al menos una lección o entregas un reto o evaluación.',
  freezeEarn: 'Cada semana (lunes a domingo) en la que estudias 3 días o más ganas 1 protector de racha (máximo 2 guardados).',
  freezeUse: 'Si un día no estudias, un protector se usa automáticamente y tu racha continúa. Si faltas 2 días seguidos, la racha vuelve a empezar.',
  minDaysForFreeze: 3,
  maxFreezes: 2,
}

export type StreakStatus = 'none' | 'done_today' | 'pending_today' | 'broken'

export type StreakResult = {
  current: number
  best: number
  freezes: number
  status: StreakStatus
  lastDate: string | null
  /** Días cubiertos por un protector. */
  frozenDays: string[]
}

/**
 * Calcula la racha a partir de los días con actividad (cualquier orden, con o sin duplicados).
 * Determinista: el mismo historial siempre da el mismo resultado.
 */
export function computeStreak(dates: string[], today: string): StreakResult {
  const days = [...new Set(dates)].filter((d) => d <= today).sort()
  let current = 0
  let best = 0
  let freezes = 0
  const frozenDays: string[] = []
  const weekCount = new Map<string, number>()
  const granted = new Set<string>()
  let prev: string | null = null

  for (const day of days) {
    if (prev) {
      const gap = daysBetween(prev, day)
      if (gap === 1) current++
      else if (gap === 2 && freezes > 0) {
        freezes--
        frozenDays.push(addDays(prev, 1))
        current += 2 // el día cubierto también cuenta
      } else current = 1
    } else current = 1
    best = Math.max(best, current)

    const w = isoWeek(day)
    const n = (weekCount.get(w) ?? 0) + 1
    weekCount.set(w, n)
    if (n === STREAK_RULES.minDaysForFreeze && !granted.has(w)) {
      granted.add(w)
      freezes = Math.min(STREAK_RULES.maxFreezes, freezes + 1)
    }
    prev = day
  }

  if (!prev) return { current: 0, best: 0, freezes: 0, status: 'none', lastDate: null, frozenDays }

  // Estado respecto a hoy: la racha sigue viva si el último día es hoy o ayer
  // (o anteayer con un protector disponible, que se usará si hoy estudias).
  const gapToday = daysBetween(prev, today)
  let status: StreakStatus
  if (gapToday === 0) status = 'done_today'
  else if (gapToday === 1 || (gapToday === 2 && freezes > 0)) status = 'pending_today'
  else {
    status = 'broken'
    current = 0
  }
  return { current, best, freezes, status, lastDate: prev, frozenDays }
}

// ---------- Puntos ----------

export const POINT_RULES = [
  { code: 'LESSON_COMPLETED', points: 10, description: 'Completar una lección (una vez por lección).' },
  { code: 'PRACTICE_FIRST_TRY', points: 2, description: 'Acertar una pregunta de práctica en el primer intento (una vez por pregunta).' },
  { code: 'QUIZ_PASSED', points: 20, description: 'Aprobar un reto de módulo (solo la primera vez).' },
  { code: 'FINAL_PASSED', points: 50, description: 'Aprobar la evaluación final de un curso (solo la primera vez).' },
  { code: 'COURSE_COMPLETED', points: 100, description: 'Completar un curso.' },
  { code: 'STREAK_MILESTONE', points: 25, description: 'Alcanzar una racha de 7, 14, 30, 60 o 100 días.' },
  { code: 'DAILY_CHALLENGE', points: 5, description: 'Cumplir un reto diario.' },
  { code: 'WEEKLY_CHALLENGE', points: 15, description: 'Cumplir un reto semanal.' },
] as const

export type PointRuleCode = (typeof POINT_RULES)[number]['code']
export const STREAK_MILESTONES = [7, 14, 30, 60, 100]

export const SCORING_NOTES = [
  'Repetir una lección o un reto ya aprobado no da puntos otra vez.',
  'Los puntos no dependen del tiempo conectado.',
  'Empate: ocupa el mejor puesto quien alcanzó primero ese puntaje.',
  'El ranking mensual se reinicia el primer día de cada mes (hora de Colombia); el histórico suma todo.',
  'Estos puntajes son internos de AprendePixel: no son puntajes del ICFES ni predicen resultados de Saber 11.',
]

// ---------- Niveles ----------

export const LEVELS = [
  { min: 0, title: 'Novato pixel' },
  { min: 100, title: 'Aprendiz' },
  { min: 250, title: 'Explorador' },
  { min: 500, title: 'Aventurero' },
  { min: 900, title: 'Estratega' },
  { min: 1400, title: 'Héroe del saber' },
  { min: 2000, title: 'Maestro pixel' },
  { min: 3000, title: 'Leyenda' },
]

export function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i]!.min) idx = i
  const cur = LEVELS[idx]!
  const next = LEVELS[idx + 1]
  return {
    level: idx + 1,
    title: cur.title,
    xp,
    currentMin: cur.min,
    nextMin: next?.min ?? null,
    progressPct: next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100,
  }
}

// ---------- Insignias ----------

export const BADGES = [
  { code: 'primera-leccion', name: 'Primer paso', description: 'Completaste tu primera lección.', icon: 'star' },
  { code: 'curioso', name: 'Mente curiosa', description: 'Respondiste 25 preguntas de práctica.', icon: 'book' },
  { code: 'reto-perfecto', name: 'Puntaje perfecto', description: 'Obtuviste 100% en un reto o evaluación.', icon: 'trophy' },
  { code: 'racha-7', name: 'Semana de fuego', description: 'Lograste una racha de 7 días.', icon: 'flame' },
  { code: 'primer-curso', name: 'Curso conquistado', description: 'Completaste tu primer curso.', icon: 'trophy' },
  { code: 'explorador', name: 'Trotamundos', description: 'Empezaste cursos de 3 áreas diferentes.', icon: 'home' },
  { code: 'brujula', name: 'Brújula lista', description: 'Presentaste el diagnóstico inicial.', icon: 'star' },
  { code: 'primer-simulacro', name: 'Valiente del simulacro', description: 'Terminaste tu primer simulacro.', icon: 'book' },
  { code: 'simulacro-70', name: 'Puntaje alto', description: 'Obtuviste 70% o más en un simulacro.', icon: 'trophy' },
  { code: 'tres-cursos', name: 'Coleccionista', description: 'Completaste 3 cursos.', icon: 'trophy' },
  { code: 'memoria-acero', name: 'Memoria de acero', description: 'Dominaste 10 preguntas en tu repaso.', icon: 'star' },
  { code: 'racha-30', name: 'Mes imparable', description: 'Lograste una racha de 30 días.', icon: 'flame' },
  { code: 'adaptativo-50', name: 'Entrenamiento a la medida', description: 'Respondiste 50 preguntas en la práctica adaptativa.', icon: 'book' },
  { code: 'cinco-areas', name: 'Explorador total', description: 'Empezaste cursos de las 5 áreas.', icon: 'home' },
  { code: 'cinco-cursos', name: 'Biblioteca andante', description: 'Completaste 5 cursos.', icon: 'trophy' },
  { code: 'racha-14', name: 'Dos semanas encendidas', description: 'Lograste una racha de 14 días.', icon: 'flame' },
  { code: 'simulacro-90', name: 'Puntaje legendario', description: 'Obtuviste 90% o más en un simulacro.', icon: 'trophy' },
  { code: 'retos-10', name: 'Cazador de retos', description: 'Cumpliste 10 retos diarios o semanales.', icon: 'star' },
] as const

/**
 * Avatares: los primeros son libres; los demás se desbloquean al ganar una insignia.
 * El código coincide con los dibujos de PixelAvatar.vue.
 */
export const AVATARS: { code: string; name: string; isDefault?: boolean; badge?: (typeof BADGES)[number]['code']; how?: string }[] = [
  { code: 'pixi', name: 'Pixi', isDefault: true },
  { code: 'gato-astronauta', name: 'Gato astronauta' },
  { code: 'robot-lector', name: 'Robot lector' },
  { code: 'colibri', name: 'Colibrí' },
  { code: 'dragon-cafetero', name: 'Dragón cafetero' },
  { code: 'tortuga-sabia', name: 'Tortuga sabia' },
  { code: 'zorro-veloz', name: 'Zorro veloz', badge: 'racha-7', how: 'Logra una racha de 7 días.' },
  { code: 'perezoso-lector', name: 'Perezoso lector', badge: 'primer-curso', how: 'Completa tu primer curso.' },
  { code: 'buho-guia', name: 'Búho guía', badge: 'brujula', how: 'Presenta el diagnóstico inicial.' },
  { code: 'jaguar-saber', name: 'Jaguar del saber', badge: 'primer-simulacro', how: 'Termina tu primer simulacro.' },
  { code: 'condor-andino', name: 'Cóndor andino', badge: 'simulacro-70', how: 'Saca 70% o más en un simulacro.' },
  { code: 'mago-numeros', name: 'Mago de los números', badge: 'tres-cursos', how: 'Completa 3 cursos.' },
  { code: 'ballena-memoria', name: 'Ballena memoriosa', badge: 'memoria-acero', how: 'Domina 10 preguntas en el repaso.' },
  { code: 'fenix-pixel', name: 'Fénix pixel', badge: 'racha-30', how: 'Logra una racha de 30 días.' },
  { code: 'titi-gris', name: 'Tití gris', badge: 'adaptativo-50', how: 'Responde 50 preguntas en la práctica adaptativa.' },
  { code: 'tucan-viajero', name: 'Tucán viajero', badge: 'cinco-areas', how: 'Empieza cursos de las 5 áreas.' },
  { code: 'oso-anteojos', name: 'Oso de anteojos', badge: 'cinco-cursos', how: 'Completa 5 cursos.' },
  { code: 'rana-dorada', name: 'Rana dorada', badge: 'racha-14', how: 'Logra una racha de 14 días.' },
  { code: 'delfin-rosado', name: 'Delfín rosado', badge: 'simulacro-90', how: 'Saca 90% o más en un simulacro.' },
  { code: 'chiguiro-zen', name: 'Chigüiro zen', badge: 'retos-10', how: 'Cumple 10 retos diarios o semanales.' },
]

// ---------- Retos ----------

export const CHALLENGES = [
  { code: 'D_LESSON', period: 'daily', title: 'Completa 1 lección hoy', target: 1 },
  { code: 'D_PRACTICE', period: 'daily', title: 'Acierta 5 preguntas de práctica hoy', target: 5 },
  { code: 'W_DAYS', period: 'weekly', title: 'Estudia 3 días esta semana', target: 3 },
  { code: 'W_PASS', period: 'weekly', title: 'Aprueba 1 reto o evaluación esta semana', target: 1 },
] as const

export type ChallengeCode = (typeof CHALLENGES)[number]['code']

/** Id numérico estable de un periodo: 20261129 (día) o 202648 (semana ISO). */
export const periodId = (period: 'daily' | 'weekly', day: string) =>
  period === 'daily' ? Number(day.replaceAll('-', '')) : Number(isoWeek(day).replace('-W', ''))
