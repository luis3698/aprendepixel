<script setup lang="ts">
import type { PublicQuestion, Response, Solution } from '~/types/learning'
import type { Rewards } from '~/composables/useRewards'
import type { AnalisisSimulacro } from '#shared/utils/test-analysis'

/**
 * Ejecuta un diagnóstico o simulacro: introducción → preguntas (con temporizador controlado por el servidor) → resultados.
 * El temporizador se anuncia a lectores de pantalla solo en hitos (10, 5 y 1 minutos), nunca cada segundo.
 */
const props = defineProps<{ testKey: string }>()

type Area = { code: string; name: string; correct: number; total: number; pct: number; level?: { key: string; label: string } }
type Summary = {
  attemptId: string
  submittedAt: string | null
  score: number
  maxScore: number
  pct: number
  elapsedSeconds: number | null
  byArea: Area[]
  byCompetency: Area[]
  recommendations: { area: Area; course: { slug: string; title: string }; level: { key: string; label: string } }[]
  analisis: AnalisisSimulacro | null
}
type Test = {
  key: string
  type: 'diagnostic' | 'mock_exam'
  title: string
  descriptionHtml: string
  timeLimitSeconds: number | null
  questions: PublicQuestion[]
  last: Summary | null
}
type Result = Summary & {
  overTime: boolean
  rewards: Rewards
  results: { id: string; correct: boolean; answered: boolean; explanationHtml: string; solution: Solution }[]
}

const { data: test, error, refresh } = await useFetch<Test>(() => `/api/tests/${props.testKey}`)
const { show: showRewards } = useRewards()

const phase = ref<'intro' | 'running' | 'results'>('intro')
const attemptId = ref('')
const responses = reactive<Record<string, Response | null>>({})
const result = ref<Result | null>(null)
const viewingLast = ref(false)
const starting = ref(false)
const sending = ref(false)
const confirming = ref(false)
const errorMsg = ref('')
const heading = ref<HTMLElement>()
const runKey = ref(0)

// ---- Tiempo aproximado y cambios de respuesta por pregunta (para el análisis del simulacro) ----
// A cada pregunta se le atribuye el tiempo desde la interacción anterior (máx. 20 min por tramo, por si la pestaña quedó abierta).
const meta: Record<string, { ms: number; changes: number }> = {}
let lastInteraction = 0
function onAnswer(id: string, value: Response | null) {
  responses[id] = value
  const now = Date.now()
  const m = (meta[id] ??= { ms: 0, changes: 0 })
  m.ms += Math.min(now - lastInteraction, 20 * 60_000)
  m.changes++
  lastInteraction = now
}

// ---- Temporizador (basado en la hora del servidor) ----
const deadline = ref<number | null>(null)
const offset = ref(0) // diferencia reloj servidor - reloj local
const remaining = ref<number | null>(null)
const timeAnnouncement = ref('')
let timer: ReturnType<typeof setInterval> | undefined
const announced = new Set<number>()

function tick() {
  if (deadline.value === null) return
  const secs = Math.max(0, Math.round((deadline.value - (Date.now() + offset.value)) / 1000))
  remaining.value = secs
  for (const m of [10, 5, 1]) {
    if (secs <= m * 60 && secs > m * 60 - 2 && !announced.has(m)) {
      announced.add(m)
      timeAnnouncement.value = `Quedan ${m} ${m === 1 ? 'minuto' : 'minutos'}.`
    }
  }
  if (secs === 0) {
    clearInterval(timer)
    timeAnnouncement.value = 'Se acabó el tiempo. Entregando tus respuestas.'
    submit()
  }
}
onBeforeUnmount(() => clearInterval(timer))
const clock = computed(() => {
  if (remaining.value === null) return ''
  const m = Math.floor(remaining.value / 60)
  const s = remaining.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

const total = computed(() => test.value?.questions.length ?? 0)
const answeredCount = computed(() => Object.values(responses).filter(Boolean).length)
const byId = computed(() => new Map(result.value?.results.map((r) => [r.id, r])))
const summary = computed<Summary | null>(() => (viewingLast.value ? test.value?.last ?? null : result.value))

async function start() {
  starting.value = true
  errorMsg.value = ''
  try {
    const res = await $fetch<{ attemptId: string; deadline: string | null; serverNow: string; resumed: boolean }>(`/api/tests/${props.testKey}/start`, { method: 'POST' })
    attemptId.value = res.attemptId
    offset.value = new Date(res.serverNow).getTime() - Date.now()
    deadline.value = res.deadline ? new Date(res.deadline).getTime() : null
    Object.keys(responses).forEach((k) => delete responses[k])
    Object.keys(meta).forEach((k) => delete meta[k])
    lastInteraction = Date.now()
    announced.clear()
    result.value = null
    viewingLast.value = false
    runKey.value++
    phase.value = 'running'
    if (deadline.value !== null) {
      tick()
      timer = setInterval(tick, 1000)
    }
    await nextTick()
    heading.value?.focus()
  } catch (e) {
    errorMsg.value = apiError(e).message
  } finally {
    starting.value = false
  }
}

async function submit() {
  if (sending.value) return
  sending.value = true
  errorMsg.value = ''
  try {
    const answers = Object.fromEntries(Object.entries(responses).filter(([, v]) => v))
    const res = await $fetch<Result>(`/api/tests/${props.testKey}/submit`, { method: 'POST', body: { attemptId: attemptId.value, answers, meta } })
    clearInterval(timer)
    result.value = res
    showRewards(res.rewards)
    confirming.value = false
    phase.value = 'results'
    await refresh()
    await nextTick()
    heading.value?.focus()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (e) {
    errorMsg.value = apiError(e).message
  } finally {
    sending.value = false
  }
}

function showLast() {
  viewingLast.value = true
  phase.value = 'results'
}

const fmtDuration = (s: number | null) => (s === null ? '' : `${Math.floor(s / 60)} min ${s % 60} s`)
const levelClass = (k?: string) => (k === 'fuerte' ? 'text-accent' : k === 'medio' ? 'text-warning' : 'text-danger')
const barClass = (k?: string) => (k === 'fuerte' ? 'bg-accent' : k === 'medio' ? 'bg-warning' : 'bg-danger')
</script>

<template>
  <UiAlert v-if="error" tone="error">No pudimos cargar la prueba. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

  <div v-else-if="test" class="flex flex-col gap-6">
    <!-- INTRODUCCIÓN -->
    <section v-if="phase === 'intro'" class="pixel-frame flex flex-col gap-4 p-6">
      <h1 ref="heading" tabindex="-1" class="text-2xl font-bold">{{ test.title }}</h1>
      <div class="prose-pixel !max-w-none text-muted" v-html="test.descriptionHtml" />
      <ul class="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <li><strong>{{ total }}</strong> preguntas</li>
        <li v-if="test.timeLimitSeconds"><strong>{{ Math.round(test.timeLimitSeconds / 60) }}</strong> minutos</li>
        <li v-else>Sin límite de tiempo</li>
      </ul>
      <UiAlert v-if="errorMsg" tone="error">{{ errorMsg }}</UiAlert>
      <div class="flex flex-wrap gap-3">
        <button type="button" class="btn btn-primary" :disabled="starting" @click="start">{{ starting ? 'Preparando…' : test.last ? 'Presentar de nuevo' : 'Empezar' }}</button>
        <button v-if="test.last" type="button" class="btn btn-secondary" @click="showLast">Ver mi último resultado ({{ test.last.pct }}%)</button>
      </div>
    </section>

    <!-- PRESENTANDO -->
    <template v-else-if="phase === 'running'">
      <header class="flex flex-wrap items-baseline justify-between gap-3">
        <h1 ref="heading" tabindex="-1" class="text-2xl font-bold">{{ test.title }}</h1>
        <p v-if="clock" class="pixel-title rounded border-2 px-3 py-2 text-sm" :class="(remaining ?? 0) <= 300 ? 'border-warning text-warning' : 'border-border'" aria-hidden="true">⏱ {{ clock }}</p>
      </header>
      <p class="sr-only" aria-live="assertive">{{ timeAnnouncement }}</p>
      <p v-if="clock" class="sr-only">Tienes un límite de {{ Math.round((test.timeLimitSeconds ?? 0) / 60) }} minutos. Te avisaremos cuando queden 10, 5 y 1 minutos.</p>

      <form class="flex flex-col gap-4" novalidate @submit.prevent="confirming = true">
        <article v-for="(q, i) in test.questions" :key="`${runKey}-${q.id}`" class="pixel-frame flex flex-col gap-4 p-5" :aria-labelledby="`st-${q.id}`">
          <p class="text-xs font-bold uppercase tracking-wide text-muted">Pregunta {{ i + 1 }} de {{ total }}</p>
          <div :id="`st-${q.id}`" class="prose-pixel !max-w-none" v-html="q.stemHtml" />
          <QuizQuestionInput :question="q" :labelledby="`st-${q.id}`" @change="onAnswer(q.id, $event)" />
        </article>

        <div class="pixel-frame sticky bottom-16 flex flex-col gap-3 p-4 sm:flex-row sm:items-center md:bottom-4">
          <p class="flex-1 text-sm" aria-live="polite">
            Respondidas: <strong>{{ answeredCount }} de {{ total }}</strong>
            <span v-if="clock" class="ml-3" :class="(remaining ?? 0) <= 300 && 'text-warning'">· Tiempo: {{ clock }}</span>
          </p>
          <UiAlert v-if="errorMsg" tone="error">{{ errorMsg }}</UiAlert>
          <template v-if="confirming">
            <p class="text-sm font-bold">{{ answeredCount < total ? `Tienes ${total - answeredCount} sin responder. ` : '' }}¿Entregar ahora?</p>
            <button type="button" class="btn btn-secondary" @click="confirming = false">Seguir revisando</button>
            <button type="button" class="btn btn-primary" :disabled="sending" @click="submit">{{ sending ? 'Calificando…' : 'Sí, entregar' }}</button>
          </template>
          <button v-else type="submit" class="btn btn-primary">Entregar</button>
        </div>
      </form>
    </template>

    <!-- RESULTADOS -->
    <template v-else-if="summary">
      <section class="pixel-frame flex flex-col items-center gap-3 p-6 text-center" aria-live="polite">
        <PixelPixiMascot :size="72" mood="happy" />
        <h1 ref="heading" tabindex="-1" class="pixel-title text-base text-accent">
          {{ test.type === 'diagnostic' ? '¡Diagnóstico listo!' : '¡Simulacro terminado!' }}
        </h1>
        <p class="text-2xl font-bold">{{ summary.score }} / {{ summary.maxScore }} · {{ summary.pct }}%</p>
        <p class="text-sm text-muted">
          <template v-if="summary.elapsedSeconds !== null">Tiempo usado: {{ fmtDuration(summary.elapsedSeconds) }}. </template>
          <template v-if="viewingLast && summary.submittedAt">Presentado el {{ new Date(summary.submittedAt).toLocaleDateString('es-CO') }}.</template>
        </p>
        <UiAlert v-if="result?.overTime" tone="info">Entregaste después del tiempo límite. Calificamos igual, pero en el examen real no se aceptaría.</UiAlert>
        <p class="max-w-lg text-xs text-muted">
          Resultado orientativo de práctica. No usa la escala del ICFES ni predice tu puntaje oficial. Las preguntas que fallaste quedaron en tu <NuxtLink to="/repaso" class="underline">repaso</NuxtLink>.
        </p>
      </section>

      <!-- Por área -->
      <section class="pixel-frame p-5" aria-labelledby="areas-res">
        <h2 id="areas-res" class="font-bold">Resultados por área</h2>
        <ul class="mt-3 flex flex-col gap-3">
          <li v-for="a in summary.byArea" :key="a.code">
            <p class="flex justify-between gap-2 text-sm">
              <span class="font-bold">{{ a.name }}</span>
              <span>{{ a.correct }}/{{ a.total }} · <span :class="levelClass(a.level?.key)">{{ a.level?.label }}</span></span>
            </p>
            <div class="mt-1 h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="a.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`${a.name}: ${a.pct}%`">
              <div class="h-full" :class="barClass(a.level?.key)" :style="{ width: `${a.pct}%` }" />
            </div>
          </li>
        </ul>
      </section>

      <!-- Recomendaciones (diagnóstico) -->
      <section v-if="summary.recommendations.length" class="pixel-frame p-5" aria-labelledby="rec-res">
        <h2 id="rec-res" class="font-bold">Tu punto de partida</h2>
        <p class="mt-1 text-sm text-muted">Te sugerimos empezar por las áreas con más oportunidad de mejora.</p>
        <ol class="mt-3 flex flex-col gap-2">
          <li v-for="(r, i) in summary.recommendations" :key="r.area.code" class="flex flex-wrap items-center gap-3 rounded border-2 border-border p-3">
            <span class="pixel-title text-xs text-accent">{{ i + 1 }}</span>
            <span class="flex-1">
              <span class="block text-xs" :class="levelClass(r.level.key)">{{ r.area.name }} · {{ r.level.label }}</span>
              <span class="font-bold">{{ r.course.title }}</span>
            </span>
            <NuxtLink :to="`/cursos/${r.course.slug}`" class="btn btn-secondary !min-h-10 text-sm">Ver curso</NuxtLink>
          </li>
        </ol>
        <p v-if="summary.recommendations.length < summary.byArea.length" class="mt-3 text-sm text-muted">
          Para algunas áreas aún no tenemos cursos para tu grado. ¡Estamos creando más!
        </p>
      </section>
      <section v-else-if="test.type === 'diagnostic'" class="pixel-frame p-5">
        <p class="text-sm text-muted">Aún no tenemos cursos para tu grado en estas áreas. ¡Estamos creando más! Mientras tanto, explora el <NuxtLink to="/cursos" class="underline">catálogo</NuxtLink>.</p>
      </section>

      <!-- Por competencia (simulacro) -->
      <section v-if="summary.byCompetency.length" class="pixel-frame p-5" aria-labelledby="comp-res">
        <h2 id="comp-res" class="font-bold">Por competencia</h2>
        <table class="mt-3 w-full text-sm">
          <thead><tr class="text-left text-muted"><th class="py-1 font-normal">Competencia</th><th class="py-1 text-right font-normal">Aciertos</th></tr></thead>
          <tbody>
            <tr v-for="c in summary.byCompetency" :key="c.code" class="border-t border-border">
              <td class="py-2 pr-3">{{ c.name }}</td>
              <td class="py-2 text-right font-bold">{{ c.correct }}/{{ c.total }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <PruebasSimulacroAnalysis v-if="summary.analisis" :analisis="summary.analisis" />

      <!-- Revisión pregunta por pregunta (solo justo después de presentar) -->
      <section v-if="result" class="flex flex-col gap-3" aria-labelledby="rev-res">
        <h2 id="rev-res" class="font-bold">Revisa tus respuestas</h2>
        <details v-for="(q, i) in test.questions" :key="q.id" class="pixel-frame p-4" :class="byId.get(q.id)?.correct ? '!border-accent/60' : '!border-warning/60'">
          <summary class="cursor-pointer text-sm font-bold">
            {{ i + 1 }}. {{ byId.get(q.id)?.correct ? '✓ Correcta' : byId.get(q.id)?.answered ? '✗ Por mejorar' : '— Sin responder' }}
          </summary>
          <div class="mt-3 flex flex-col gap-3">
            <div class="prose-pixel !max-w-none text-sm" v-html="q.stemHtml" />
            <QuizSolutionText v-if="byId.get(q.id)" :question="q" :solution="byId.get(q.id)!.solution" />
            <div class="prose-pixel !max-w-none text-sm text-muted" v-html="byId.get(q.id)?.explanationHtml" />
            <QuizReportQuestion :question-id="q.id" />
          </div>
        </details>
      </section>

      <div class="flex flex-wrap gap-3">
        <button type="button" class="btn btn-secondary" @click="phase = 'intro'">Volver</button>
        <NuxtLink to="/cursos" class="btn btn-primary">Ir a los cursos</NuxtLink>
      </div>
    </template>
  </div>
</template>
