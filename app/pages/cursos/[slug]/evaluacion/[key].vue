<script setup lang="ts">
import type { PublicQuestion, Response, Solution } from '~/types/learning'
import type { Rewards } from '~/composables/useRewards'

definePageMeta({ middleware: 'auth' })

type Assessment = {
  course: { slug: string; title: string }
  key: string
  type: 'module_quiz' | 'final_exam'
  title: string
  passingScorePct: number
  timeLimitSeconds: number | null
  questions: PublicQuestion[]
}
type Result = {
  score: number
  maxScore: number
  pct: number
  passed: boolean
  passingScorePct: number
  courseCompleted: boolean
  results: { id: string; correct: boolean; answered: boolean; explanationHtml: string; solution: Solution }[]
}

const route = useRoute()
const slug = route.params.slug as string
const key = route.params.key as string
const { data: assessment, error, refresh } = await useFetch<Assessment>(`/api/courses/${slug}/assessments/${key}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Evaluación no encontrada', fatal: true })
useSeoMeta({ title: () => assessment.value?.title ?? 'Evaluación' })

const { show: showRewards } = useRewards()
const responses = reactive<Record<string, Response | null>>({})
const result = ref<Result | null>(null)
const confirming = ref(false)
const sending = ref(false)
const submitError = ref('')
const celebrate = ref(0)
const attempt = ref(0)
const resultHeading = ref<HTMLElement>()

const answeredCount = computed(() => Object.values(responses).filter(Boolean).length)
const total = computed(() => assessment.value?.questions.length ?? 0)
const byId = computed(() => new Map(result.value?.results.map((r) => [r.id, r])))
/** Resultados en el orden de las preguntas, para la batalla contra el jefe. */
const batalla = computed(() => (result.value && assessment.value ? { aciertos: assessment.value.questions.map((q) => !!byId.value.get(q.id)?.correct), aprobado: result.value.passed } : null))

async function submit() {
  sending.value = true
  submitError.value = ''
  try {
    const answers = Object.fromEntries(Object.entries(responses).filter(([, v]) => v))
    const res = await $fetch<Result & { rewards?: Rewards }>(`/api/courses/${slug}/assessments/${key}/submit`, { method: 'POST', body: { answers } })
    result.value = res
    showRewards(res.rewards)
    confirming.value = false
    if (result.value.passed) celebrate.value++
    await nextTick()
    resultHeading.value?.focus()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (e) {
    submitError.value = apiError(e).message
  } finally {
    sending.value = false
  }
}

async function tryAgain() {
  result.value = null
  Object.keys(responses).forEach((k) => delete responses[k])
  attempt.value++
  await refresh() // nuevo orden de opciones
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <div v-if="assessment" class="mx-auto flex max-w-3xl flex-col gap-6">
    <PixelCelebration :trigger="celebrate" />

    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/cursos" class="underline hover:text-text">Cursos</NuxtLink> ›
      <NuxtLink :to="`/cursos/${assessment.course.slug}`" class="underline hover:text-text">{{ assessment.course.title }}</NuxtLink>
    </nav>

    <header class="flex flex-col gap-2">
      <p class="text-sm font-bold text-accent">{{ assessment.type === 'final_exam' ? 'Evaluación final' : 'Reto del módulo' }}</p>
      <h1 class="text-3xl font-bold">{{ assessment.title }}</h1>
      <p class="text-muted">
        {{ total }} preguntas · Necesitas {{ assessment.passingScorePct }}% para aprobar. Verás las respuestas y explicaciones al entregar.
        Es una práctica: no es una prueba oficial.
      </p>
    </header>

    <ClientOnly>
      <CursosBossBattle :clave="assessment.key" :final="assessment.type === 'final_exam'" :total="total" :aprobar-pct="assessment.passingScorePct" :respondidas="answeredCount" :resultado="batalla" />
    </ClientOnly>

    <!-- Resultado -->
    <section v-if="result" class="pixel-frame flex flex-col items-center gap-3 p-6 text-center" aria-live="polite">
      <PixelPixiMascot :size="72" :mood="result.passed ? 'happy' : 'idle'" />
      <h2 ref="resultHeading" tabindex="-1" class="pixel-title text-base" :class="result.passed ? 'text-accent' : 'text-warning'">
        {{ result.passed ? '¡Aprobaste!' : '¡Buen intento!' }}
      </h2>
      <p class="text-2xl font-bold">{{ result.score }} / {{ result.maxScore }} · {{ result.pct }}%</p>
      <p class="max-w-md text-muted">
        <template v-if="result.courseCompleted">🏆 ¡Completaste todo el curso! Excelente constancia.</template>
        <template v-else-if="result.passed">Sigue así. Revisa abajo las explicaciones para reforzar.</template>
        <template v-else>Necesitas {{ result.passingScorePct }}%. Lee las explicaciones, repasa las lecciones y vuelve a intentarlo cuando quieras.</template>
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <button type="button" class="btn btn-secondary" @click="tryAgain">Intentar de nuevo</button>
        <NuxtLink :to="`/cursos/${assessment.course.slug}`" class="btn btn-primary">Volver al curso</NuxtLink>
      </div>
    </section>

    <!-- Preguntas -->
    <form class="flex flex-col gap-4" novalidate @submit.prevent="confirming = true">
      <article
        v-for="(q, i) in assessment.questions"
        :key="`${attempt}-${q.id}`"
        class="pixel-frame flex flex-col gap-4 p-5"
        :class="byId.get(q.id) && (byId.get(q.id)!.correct ? '!border-accent/70' : '!border-warning/70')"
        :aria-labelledby="`stem-${q.id}`"
      >
        <div class="flex items-center justify-between gap-2">
          <p class="text-xs font-bold uppercase tracking-wide text-muted">Pregunta {{ i + 1 }} de {{ total }}</p>
          <p v-if="byId.get(q.id)" class="text-sm font-bold" :class="byId.get(q.id)!.correct ? 'text-accent' : 'text-warning'">
            {{ byId.get(q.id)!.correct ? '✓ Correcta' : byId.get(q.id)!.answered ? '✗ Por mejorar' : '— Sin responder' }}
          </p>
        </div>
        <div :id="`stem-${q.id}`" class="prose-pixel !max-w-none" v-html="q.stemHtml" />
        <QuizQuestionInput :question="q" :labelledby="`stem-${q.id}`" :disabled="!!result" :solution="byId.get(q.id)?.correct ? byId.get(q.id)!.solution : null" @change="responses[q.id] = $event" />
        <div v-if="byId.get(q.id)" class="flex flex-col gap-2 rounded border-2 border-border bg-surface-2 p-4">
          <QuizSolutionText v-if="!byId.get(q.id)!.correct" :question="q" :solution="byId.get(q.id)!.solution" />
          <div class="prose-pixel !max-w-none text-sm" v-html="byId.get(q.id)!.explanationHtml" />
        </div>
      </article>

      <div v-if="!result" class="pixel-frame sticky bottom-16 flex flex-col gap-3 p-4 md:bottom-4 sm:flex-row sm:items-center">
        <p class="flex-1 text-sm" aria-live="polite">Respondidas: <strong>{{ answeredCount }} de {{ total }}</strong></p>
        <UiAlert v-if="submitError" tone="error">{{ submitError }}</UiAlert>
        <template v-if="confirming">
          <p class="text-sm font-bold">{{ answeredCount < total ? `Tienes ${total - answeredCount} sin responder. ` : '' }}¿Entregar ahora?</p>
          <button type="button" class="btn btn-secondary" @click="confirming = false">Seguir revisando</button>
          <button type="button" class="btn btn-primary" :disabled="sending" @click="submit">{{ sending ? 'Calificando…' : 'Sí, entregar' }}</button>
        </template>
        <button v-else type="submit" class="btn btn-primary">Entregar</button>
      </div>
    </form>
  </div>
</template>
