<script setup lang="ts">
import type { PublicQuestion } from '~/types/learning'

/**
 * Práctica adaptativa: preguntas que se ajustan al nivel del estudiante en cada área.
 * Sesiones cortas de 10 preguntas; los errores pasan al repaso.
 */
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Práctica adaptativa' })

type Area = { code: string; name: string; color: string; rating: number; level: string; pct: number; answered: number; accuracy: number | null; available: boolean }
type Next = { area: { code: string; name: string; color: string }; rating: number; level: string; difficulty: number; question: PublicQuestion }
type Adaptive = { rating: number; delta: number; level: string; pct: number }

const { data: summary, refresh: refreshSummary } = await useFetch<{ grade: number | null; areas: Area[] }>('/api/adaptive')

const SESSION = ADAPTIVE_SESSION_SIZE
const phase = ref<'choose' | 'play' | 'done'>('choose')
const chosen = ref('')
const current = ref<Next | null>(null)
const answered = ref<{ id: string; correct: boolean; adaptive?: Adaptive } | null>(null)
const history = ref<{ correct: boolean; areaName: string }[]>([])
const seen = ref<string[]>([])
const loading = ref(false)
const error = ref('')
const celebrate = ref(0)
const startRating = ref<Record<string, number>>({})

const available = computed(() => summary.value?.areas.filter((a) => a.available) ?? [])
const correctCount = computed(() => history.value.filter((h) => h.correct).length)

async function loadNext() {
  loading.value = true
  error.value = ''
  answered.value = null
  try {
    const res = await $fetch<Next>('/api/adaptive/next', { query: { area: chosen.value, skip: seen.value.slice(-SESSION).join(',') } })
    current.value = res
    seen.value.push(res.question.id)
    if (!(res.area.code in startRating.value)) startRating.value[res.area.code] = res.rating
  } catch (e) {
    error.value = apiError(e).message
  } finally {
    loading.value = false
  }
}

async function start(code: string) {
  chosen.value = code
  history.value = []
  seen.value = []
  startRating.value = {}
  phase.value = 'play'
  await loadNext()
}

function onAnswered(r: { id: string; correct: boolean; adaptive?: Adaptive }) {
  answered.value = r
  history.value.push({ correct: r.correct, areaName: current.value?.area.name ?? '' })
}

async function next() {
  if (history.value.length >= SESSION) {
    phase.value = 'done'
    await refreshSummary()
    return
  }
  await loadNext()
}

function backToMenu() {
  phase.value = 'choose'
  current.value = null
  refreshSummary()
}

/** Cambios de nivel de la sesión, por área practicada. */
const sessionChanges = computed(() =>
  (summary.value?.areas ?? [])
    .filter((a) => a.code in startRating.value)
    .map((a) => ({ ...a, before: startRating.value[a.code]!, diff: Math.round((a.rating - startRating.value[a.code]!) * 100) / 100 })),
)
const stars = (d: number) => '★'.repeat(d) + '☆'.repeat(5 - d)
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <PixelCelebration :trigger="celebrate" />
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-base">Práctica adaptativa</h1>
      <p class="text-muted">
        Las preguntas se ajustan a ti: si aciertas, suben de nivel; si fallas, bajan un poco y la pregunta pasa a tu repaso.
        Sesiones de {{ SESSION }} preguntas.
      </p>
    </header>

    <!-- Elegir área -->
    <template v-if="phase === 'choose'">
      <section class="pixel-frame flex flex-col gap-4 p-5" aria-labelledby="niveles-title">
        <h2 id="niveles-title" class="font-bold">Tu nivel por área</h2>
        <ul class="flex flex-col gap-3">
          <li v-for="a in summary?.areas" :key="a.code" class="flex flex-wrap items-center gap-3">
            <span class="w-44 font-bold" :style="{ color: a.color }">{{ a.name }}</span>
            <div class="min-w-40 flex-1">
              <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="a.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`Nivel en ${a.name}: ${a.level}`">
                <div class="h-full" :style="{ width: `${a.pct}%`, background: a.color }" />
              </div>
              <p class="mt-1 text-xs text-muted">
                {{ a.answered ? `${a.level} · ${a.answered} ${a.answered === 1 ? 'respuesta' : 'respuestas'} · ${a.accuracy}% de aciertos` : 'Aún sin practicar' }}
              </p>
            </div>
            <button type="button" class="btn btn-secondary !min-h-9 text-sm" :disabled="!a.available" @click="start(a.code)">
              {{ a.available ? 'Practicar' : 'Pronto' }}
            </button>
          </li>
        </ul>
        <p v-if="available.length < (summary?.areas.length ?? 0)" class="text-xs text-muted">«Pronto»: todavía no hay preguntas de práctica de esa área para tu grado.</p>
      </section>

      <section v-if="available.length > 1" class="pixel-frame flex flex-col gap-3 border-accent/60 p-5 sm:flex-row sm:items-center">
        <p class="flex-1">
          <strong class="text-accent">Modo refuerzo:</strong> elegimos por ti el área donde más te cuesta.
        </p>
        <button type="button" class="btn btn-primary" @click="start('mezcla')">Empezar refuerzo</button>
      </section>
      <p v-if="!available.length" class="pixel-frame p-5 text-muted">Aún no hay preguntas de práctica para tu grado. ¡Vuelve pronto!</p>
    </template>

    <!-- Sesión -->
    <template v-else-if="phase === 'play'">
      <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
        <button type="button" class="underline text-muted hover:text-text" @click="backToMenu">← Elegir otra área</button>
        <span class="text-muted">Pregunta {{ Math.min(history.length + (answered ? 0 : 1), SESSION) }} de {{ SESSION }} · {{ correctCount }} {{ correctCount === 1 ? 'acierto' : 'aciertos' }}</span>
      </div>
      <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
      <p v-if="loading && !current" class="text-muted">Buscando una pregunta para ti…</p>

      <template v-if="current">
        <p class="text-sm">
          <strong :style="{ color: current.area.color }">{{ current.area.name }}</strong>
          · Dificultad <span :aria-label="`${current.difficulty} de 5`">{{ stars(current.difficulty) }}</span>
          · Nivel: {{ answered?.adaptive?.level ?? current.level }}
        </p>
        <QuizPracticeQuestion
          :key="current.question.id"
          :question="current.question"
          :index="history.length + (answered ? 0 : 1)"
          :total="SESSION"
          endpoint="/api/adaptive/answer"
          :allow-retry="false"
          @answered="onAnswered"
          @celebrate="celebrate++"
        >
          <template #after>
            <template v-if="answered">
              <span v-if="answered.adaptive" class="self-center text-sm" :class="answered.adaptive.delta >= 0 ? 'text-accent' : 'text-warning'" aria-live="polite">
                {{ answered.adaptive.delta >= 0 ? '▲ Subiste' : '▼ Bajaste' }} un poco: nivel {{ answered.adaptive.level }}
              </span>
              <button type="button" class="btn btn-primary" :disabled="loading" @click="next">
                {{ history.length >= SESSION ? 'Ver resultados' : 'Siguiente pregunta →' }}
              </button>
            </template>
          </template>
        </QuizPracticeQuestion>
      </template>
    </template>

    <!-- Resultados -->
    <section v-else class="pixel-frame flex flex-col items-center gap-4 p-6 text-center" aria-live="polite">
      <p class="pixel-title text-sm text-accent">¡Sesión terminada!</p>
      <p class="text-lg">Acertaste <strong>{{ correctCount }}</strong> de {{ history.length }}.</p>
      <ul class="flex w-full max-w-md flex-col gap-2 text-left">
        <li v-for="c in sessionChanges" :key="c.code" class="flex items-center justify-between rounded border-2 border-border p-3">
          <span class="font-bold" :style="{ color: c.color }">{{ c.name }}</span>
          <span>{{ c.level }} <span class="text-sm" :class="c.diff >= 0 ? 'text-accent' : 'text-warning'">({{ c.diff >= 0 ? '+' : '' }}{{ c.diff.toFixed(2) }})</span></span>
        </li>
      </ul>
      <p v-if="correctCount < history.length" class="text-sm text-muted">Las preguntas que fallaste quedaron en tu <NuxtLink to="/repaso" class="underline">repaso</NuxtLink>.</p>
      <div class="flex flex-wrap justify-center gap-3">
        <button type="button" class="btn btn-primary" @click="start(chosen)">Otra sesión</button>
        <button type="button" class="btn btn-secondary" @click="backToMenu">Elegir otra área</button>
      </div>
    </section>
  </div>
</template>
