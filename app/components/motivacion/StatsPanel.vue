<script setup lang="ts">
/** Panel de motivación del estudiante: nivel, racha (con calendario), retos, insignias y últimos puntos. */
type Stats = {
  points: { total: number; month: number }
  level: { level: number; title: string; xp: number; nextMin: number | null; progressPct: number }
  streak: { current: number; best: number; freezes: number; status: 'none' | 'done_today' | 'pending_today' | 'broken'; activeDays: number }
  calendar: { date: string; state: 'active' | 'frozen' | 'empty' }[]
  badges: { code: string; name: string; description: string; icon: 'star' | 'book' | 'trophy' | 'flame' | 'home'; earned: boolean; awardedAt: string | null }[]
  challenges: {
    active: { code: string; kind: 'daily' | 'weekly' | 'mission'; title: string; detail: string; target: number; value: number; done: boolean; reward: number; href: string | null }[]
    completed: { code: string; kind: string; title: string; reward: number }[]
  }
  recent: { description: string; code: string; points: number; awardedAt: string }[]
}
const { data: stats, error, refresh } = await useFetch<Stats>('/api/me/stats')

const streakMsg = computed(() => {
  const s = stats.value?.streak
  if (!s) return ''
  return {
    none: 'Completa una lección para empezar tu racha.',
    done_today: '¡Ya estudiaste hoy! Tu racha está a salvo.',
    pending_today: 'Estudia hoy para mantener tu racha.',
    broken: 'Tu racha se reinició. ¡Hoy es buen día para empezar otra!',
  }[s.status]
})
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
const weekdays = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
// Alinear el calendario para que cada columna sea un día de la semana (lunes primero).
const offset = computed(() => {
  const first = stats.value?.calendar[0]?.date
  if (!first) return 0
  return (new Date(`${first}T12:00:00Z`).getUTCDay() + 6) % 7
})
</script>

<template>
  <UiAlert v-if="error" tone="error">No pudimos cargar tu progreso. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>
  <div v-else-if="stats" class="flex flex-col gap-4">
    <div class="grid gap-4 md:grid-cols-2">
      <!-- Nivel y puntos -->
      <section class="pixel-frame flex flex-col gap-3 p-5" aria-labelledby="nivel-title">
        <h2 id="nivel-title" class="text-sm font-bold uppercase tracking-wide text-muted">Nivel {{ stats.level.level }}</h2>
        <p class="pixel-title text-sm text-accent">{{ stats.level.title }}</p>
        <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="stats.level.progressPct" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso hacia el siguiente nivel">
          <div class="h-full bg-accent" :style="{ width: `${stats.level.progressPct}%` }" />
        </div>
        <p class="text-sm text-muted">
          <strong class="text-text">{{ stats.points.total }}</strong> puntos en total · <strong class="text-text">{{ stats.points.month }}</strong> este mes
          <template v-if="stats.level.nextMin"> · faltan {{ stats.level.nextMin - stats.points.total }} para subir</template>
        </p>
      </section>

      <!-- Racha -->
      <section class="pixel-frame flex flex-col gap-3 p-5" aria-labelledby="racha-title">
        <div class="flex items-center gap-3">
          <span :class="stats.streak.current > 0 ? 'text-warning' : 'text-border'"><AppIcon name="flame" /></span>
          <h2 id="racha-title" class="text-sm font-bold uppercase tracking-wide text-muted">Racha</h2>
        </div>
        <p><span class="pixel-title text-lg">{{ stats.streak.current }}</span> <span class="text-muted">{{ stats.streak.current === 1 ? 'día' : 'días' }} · mejor: {{ stats.streak.best }}</span></p>
        <p class="text-sm" :class="stats.streak.status === 'pending_today' ? 'text-warning' : 'text-muted'">{{ streakMsg }}</p>
        <p class="text-xs text-muted">🛡 Protectores disponibles: {{ stats.streak.freezes }} de 2</p>
      </section>
    </div>

    <!-- Calendario de actividad (últimas 5 semanas) -->
    <section class="pixel-frame p-5" aria-labelledby="cal-title">
      <h2 id="cal-title" class="text-sm font-bold uppercase tracking-wide text-muted">Tus últimas 5 semanas</h2>
      <div class="mt-3 grid max-w-sm grid-cols-7 gap-1.5" role="list">
        <span v-for="(d, i) in weekdays" :key="`h${i}`" class="text-center text-xs text-muted" aria-hidden="true">{{ d }}</span>
        <span v-for="n in offset" :key="`o${n}`" aria-hidden="true" />
        <span
          v-for="c in stats.calendar"
          :key="c.date"
          role="listitem"
          class="aspect-square rounded-sm border-2"
          :class="{ 'border-accent bg-accent': c.state === 'active', 'border-info bg-info/40': c.state === 'frozen', 'border-border bg-bg': c.state === 'empty' }"
          :aria-label="`${fmt(c.date)}: ${c.state === 'active' ? 'estudiaste' : c.state === 'frozen' ? 'cubierto por un protector' : 'sin actividad'}`"
          :title="fmt(c.date)"
        />
      </div>
      <p class="mt-3 flex flex-wrap gap-4 text-xs text-muted">
        <span><span class="mr-1 inline-block size-3 rounded-sm bg-accent align-middle" />Estudiaste</span>
        <span><span class="mr-1 inline-block size-3 rounded-sm bg-info/40 align-middle" />Protector usado</span>
        <span>{{ stats.streak.activeDays }} días activos en total</span>
      </p>
    </section>

    <!-- Retos dinámicos -->
    <section class="pixel-frame p-5" aria-labelledby="retos-title">
      <h2 id="retos-title" class="text-sm font-bold uppercase tracking-wide text-muted">Retos</h2>
      <p class="mt-1 text-xs text-muted">Cambian según tu avance: cuando cumples uno, aparece el siguiente.</p>
      <TransitionGroup tag="ul" name="reto" class="mt-3 grid gap-3 sm:grid-cols-2">
        <li v-for="c in stats.challenges.active" :key="c.code" class="flex flex-col gap-2 rounded border-2 p-3" :class="c.kind === 'mission' ? 'border-info/50' : 'border-border'">
          <p class="flex items-start justify-between gap-2 text-sm">
            <span class="font-bold">{{ c.title }}</span>
            <span class="shrink-0 text-xs" :class="c.reward ? 'text-warning' : 'text-info'">{{ c.reward ? `+${c.reward} pts` : 'Misión' }}</span>
          </p>
          <p class="text-xs text-muted">{{ c.detail }}</p>
          <div v-if="c.target > 1" class="h-2 overflow-hidden rounded-sm bg-bg" role="progressbar" :aria-valuenow="c.value" aria-valuemin="0" :aria-valuemax="c.target" :aria-label="c.title">
            <div class="h-full bg-accent" :style="{ width: `${Math.min(100, (c.value / c.target) * 100)}%` }" />
          </div>
          <div class="flex items-center justify-between gap-2 text-xs">
            <span v-if="c.target > 1" class="text-muted">{{ c.value }} / {{ c.target }}{{ c.code === 'M_FINISH_COURSE' ? ' %' : '' }}</span>
            <NuxtLink v-if="c.href" :to="c.href" class="ml-auto font-bold text-accent underline">¡Vamos! →</NuxtLink>
          </div>
        </li>
      </TransitionGroup>
      <div v-if="stats.challenges.completed.length" class="mt-4">
        <p class="text-xs font-bold uppercase text-accent">Cumplidos</p>
        <ul class="mt-2 flex flex-wrap gap-2">
          <li v-for="c in stats.challenges.completed" :key="c.code" class="rounded border-2 border-accent/60 px-2 py-1 text-xs">✓ {{ c.title }} <span class="text-warning">+{{ c.reward }}</span></li>
        </ul>
      </div>
    </section>

    <!-- Insignias -->
    <section class="pixel-frame p-5" aria-labelledby="insignias-title">
      <h2 id="insignias-title" class="text-sm font-bold uppercase tracking-wide text-muted">Insignias ({{ stats.badges.filter((b) => b.earned).length }}/{{ stats.badges.length }})</h2>
      <ul class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <li v-for="b in stats.badges" :key="b.code" class="flex items-start gap-3 rounded border-2 p-3" :class="b.earned ? 'border-warning/70' : 'border-border opacity-60'">
          <span :class="b.earned ? 'text-warning' : 'text-border'"><AppIcon :name="b.icon" /></span>
          <span>
            <span class="block text-sm font-bold">{{ b.name }}</span>
            <span class="block text-xs text-muted">{{ b.description }}</span>
            <span class="sr-only">{{ b.earned ? '(obtenida)' : '(aún no obtenida)' }}</span>
          </span>
        </li>
      </ul>
    </section>

    <!-- Últimos puntos -->
    <section v-if="stats.recent.length" class="pixel-frame p-5" aria-labelledby="hist-title">
      <h2 id="hist-title" class="text-sm font-bold uppercase tracking-wide text-muted">Últimos puntos</h2>
      <ul class="mt-3 flex flex-col divide-y divide-border text-sm">
        <li v-for="(r, i) in stats.recent" :key="i" class="flex justify-between gap-3 py-2">
          <span class="text-muted">{{ r.description }}</span>
          <span class="shrink-0 font-bold text-accent">+{{ r.points }}</span>
        </li>
      </ul>
      <NuxtLink to="/puntajes#reglas" class="mt-3 inline-block text-sm underline">¿Cómo se calculan los puntos?</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.reto-enter-active,
.reto-leave-active {
  transition: all 0.3s steps(4);
}
.reto-enter-from,
.reto-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>
