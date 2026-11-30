/**
 * Retos dinámicos del perfil: los retos que dan puntos (diarios y semanales) más «misiones» que cambian
 * según el progreso del estudiante. Cuando cumple un reto, pasa a «Cumplidos» y otra misión ocupa su lugar.
 * Función pura (sin base de datos) para poder probarla.
 */
export type BaseChallenge = { code: string; period: 'daily' | 'weekly'; title: string; target: number; value: number; reward: number }

export type MissionFacts = {
  base: BaseChallenge[]
  /** Siguiente lección pendiente del último curso en el que estudió. */
  nextLesson: { courseSlug: string; courseTitle: string; lessonKey: string; lessonTitle: string } | null
  /** Curso empezado con avance entre 50 % y 99 %. */
  nearlyDone: { slug: string; title: string; pct: number } | null
  /** Un área en la que aún no ha empezado ningún curso. */
  untriedArea: { code: string; name: string } | null
  reviewDue: number
  diagnosticDone: boolean
  mockDone: boolean
  adaptiveToday: number
  streak: number
  activeToday: boolean
  grade: number | null
}

export type Challenge = {
  code: string
  kind: 'daily' | 'weekly' | 'mission'
  title: string
  detail: string
  target: number
  value: number
  done: boolean
  reward: number
  href: string | null
}

/** Máximo de retos activos visibles a la vez. */
export const ACTIVE_SLOTS = 5
const NEXT_STREAK = [3, 7, 14, 30, 60, 100]

export function pickChallenges(f: MissionFacts): { active: Challenge[]; completed: Challenge[] } {
  const base: Challenge[] = f.base.map((b) => ({
    code: b.code,
    kind: b.period,
    title: b.title,
    detail: b.period === 'daily' ? 'Se renueva cada día' : 'Se renueva cada lunes',
    target: b.target,
    value: Math.min(b.value, b.target),
    done: b.value >= b.target,
    reward: b.reward,
    href: null,
  }))
  const missions: (Challenge & { priority: number })[] = []
  const mission = (priority: number, m: Omit<Challenge, 'kind' | 'done' | 'reward'>) => missions.push({ ...m, kind: 'mission', done: false, reward: 0, priority })

  if (f.streak > 0 && !f.activeToday) {
    mission(100, { code: 'M_SAVE_STREAK', title: `Salva tu racha de ${f.streak} ${f.streak === 1 ? 'día' : 'días'}`, detail: 'Completa una lección o práctica hoy', target: 1, value: 0, href: f.nextLesson ? `/cursos/${f.nextLesson.courseSlug}/leccion/${f.nextLesson.lessonKey}` : '/cursos' })
  }
  if (f.reviewDue > 0) {
    const n = Math.min(f.reviewDue, 10)
    mission(90, { code: 'M_REVIEW', title: `Repasa ${n} ${n === 1 ? 'pregunta pendiente' : 'preguntas pendientes'}`, detail: 'Las que fallaste vuelven para que las domines', target: n, value: 0, href: '/repaso' })
  }
  if (f.nextLesson) {
    mission(85, { code: 'M_NEXT_LESSON', title: `Continúa: «${f.nextLesson.lessonTitle}»`, detail: `Curso: ${f.nextLesson.courseTitle}`, target: 1, value: 0, href: `/cursos/${f.nextLesson.courseSlug}/leccion/${f.nextLesson.lessonKey}` })
  }
  if (f.nearlyDone) {
    mission(80, { code: 'M_FINISH_COURSE', title: `Termina «${f.nearlyDone.title}»`, detail: `Vas en ${f.nearlyDone.pct} %: ¡ya casi ganas el certificado!`, target: 100, value: f.nearlyDone.pct, href: `/cursos/${f.nearlyDone.slug}` })
  }
  if (!f.diagnosticDone) {
    mission(70, { code: 'M_DIAGNOSTIC', title: 'Presenta tu diagnóstico', detail: 'Descubre qué cursos te convienen', target: 1, value: 0, href: '/diagnostico' })
  }
  if (f.adaptiveToday < 10) {
    mission(60, { code: 'M_ADAPTIVE', title: 'Responde 10 preguntas en la práctica adaptativa', detail: 'Se ajustan a tu nivel', target: 10, value: f.adaptiveToday, href: '/practica' })
  }
  if (f.untriedArea) {
    mission(50, { code: 'M_NEW_AREA', title: `Explora ${f.untriedArea.name}`, detail: 'Empieza tu primer curso de esta área', target: 1, value: 0, href: `/cursos?area=${f.untriedArea.code}` })
  }
  if (!f.mockDone && (f.grade ?? 0) >= 3) {
    mission(40, { code: 'M_MOCK', title: 'Presenta un simulacro de tu grado', detail: 'Practica con tiempo, como en las pruebas Saber', target: 1, value: 0, href: '/simulacros' })
  }
  const nextGoal = NEXT_STREAK.find((g) => g > f.streak)
  if (nextGoal && f.activeToday) {
    mission(30, { code: 'M_STREAK_GOAL', title: `Llega a una racha de ${nextGoal} días`, detail: 'Estudia un poco cada día', target: nextGoal, value: f.streak, href: null })
  }

  const pending = base.filter((c) => !c.done)
  const ordered = missions.sort((a, b) => b.priority - a.priority).map(({ priority: _p, ...m }) => m)
  const active = [...pending, ...ordered].slice(0, Math.max(ACTIVE_SLOTS, pending.length))
  return { active, completed: base.filter((c) => c.done) }
}
