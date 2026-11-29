/** Avisos de recompensas (puntos, insignias) tras eventos de aprendizaje. */
export type Rewards = {
  pointsGained: number
  awards: { code: string; points: number }[]
  newBadges: { code: string; name: string }[]
  streak: { current: number; status: string }
} | null | undefined

type Toast = { id: number; title: string; detail: string; kind: 'points' | 'badge' }

const LABELS: Record<string, string> = {
  LESSON_COMPLETED: 'Lección completada',
  PRACTICE_FIRST_TRY: 'Acierto al primer intento',
  QUIZ_PASSED: 'Reto aprobado',
  FINAL_PASSED: 'Evaluación final aprobada',
  COURSE_COMPLETED: '¡Curso completado!',
  STREAK_MILESTONE: 'Hito de racha',
  DAILY_CHALLENGE: 'Reto diario cumplido',
  WEEKLY_CHALLENGE: 'Reto semanal cumplido',
}

let nextId = 1

export function useRewards() {
  const toasts = useState<Toast[]>('reward-toasts', () => [])

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function show(r: Rewards) {
    if (!r) return
    const add = (t: Omit<Toast, 'id'>) => {
      const id = nextId++
      toasts.value = [...toasts.value, { id, ...t }].slice(-4)
      setTimeout(() => dismiss(id), 5000)
    }
    if (r.pointsGained > 0) {
      const detail = r.awards.map((a) => `${LABELS[a.code] ?? a.code} (+${a.points})`).join(' · ')
      add({ kind: 'points', title: `+${r.pointsGained} puntos`, detail })
    }
    for (const b of r.newBadges) add({ kind: 'badge', title: '¡Nueva insignia!', detail: b.name })
  }

  return { toasts, show, dismiss }
}
