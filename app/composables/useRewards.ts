/** Avisos de recompensas (puntos, insignias, retos) tras eventos de aprendizaje. */
export type Rewards = {
  pointsGained: number
  awards: { code: string; points: number }[]
  newBadges: { code: string; name: string }[]
  streak: { current: number; status: string }
} | null | undefined

type Toast = { id: number; title: string; detail: string; kind: 'points' | 'badge' }
/** Celebración grande en pantalla: insignia nueva, reto cumplido o curso completado. */
export type Celebration = { id: number; kind: 'badge' | 'challenge' | 'course'; title: string; name: string; detail: string; icon: 'trophy' | 'flame' | 'star' | 'book' | 'home' }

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
  const celebrations = useState<Celebration[]>('reward-celebrations', () => [])

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }
  function dismissCelebration(id: number) {
    celebrations.value = celebrations.value.filter((c) => c.id !== id)
  }

  function show(r: Rewards) {
    if (!r) return
    const add = (t: Omit<Toast, 'id'>) => {
      const id = nextId++
      toasts.value = [...toasts.value, { id, ...t }].slice(-4)
      setTimeout(() => dismiss(id), 5000)
    }
    const celebrate = (c: Omit<Celebration, 'id'>) => {
      celebrations.value = [...celebrations.value, { id: nextId++, ...c }].slice(-5)
    }
    if (r.pointsGained > 0) {
      const detail = r.awards.map((a) => `${LABELS[a.code] ?? a.code} (+${a.points})`).join(' · ')
      add({ kind: 'points', title: `+${r.pointsGained} puntos`, detail })
    }
    for (const b of r.newBadges) {
      const icon = (BADGES.find((x) => x.code === b.code)?.icon ?? 'trophy') as Celebration['icon']
      celebrate({ kind: 'badge', title: '¡Logro desbloqueado!', name: b.name, detail: BADGES.find((x) => x.code === b.code)?.description ?? '', icon })
    }
    for (const a of r.awards) {
      if (a.code === 'DAILY_CHALLENGE' || a.code === 'WEEKLY_CHALLENGE') {
        celebrate({ kind: 'challenge', title: a.code === 'WEEKLY_CHALLENGE' ? '¡Reto semanal cumplido!' : '¡Reto diario cumplido!', name: `+${a.points} puntos`, detail: 'Mira tus próximos retos en tu perfil.', icon: 'star' })
      }
    }
    if (r.awards.some((a) => a.code === 'COURSE_COMPLETED')) {
      celebrate({ kind: 'course', title: '¡Curso completado!', name: 'Tu certificado está listo', detail: 'Lo encuentras en tu perfil, en «Mis certificados».', icon: 'trophy' })
    }
  }

  return { toasts, celebrations, show, dismiss, dismissCelebration }
}
