<script setup lang="ts">
import type { Feedback, PublicQuestion, Response } from '~/types/learning'
import type { Rewards } from '~/composables/useRewards'

/** Pregunta de práctica con retroalimentación inmediata, pista y reintento. */
const props = withDefaults(
  defineProps<{ question: PublicQuestion; index: number; total: number; endpoint: string; allowRetry?: boolean; label?: string }>(),
  { allowRetry: true, label: undefined },
)
type AdaptiveInfo = { rating: number; delta: number; level: string; pct: number }
const emit = defineEmits<{ answered: [{ id: string; correct: boolean; next?: { box: number; dueDate: string; mastered: boolean }; adaptive?: AdaptiveInfo; offline?: boolean }]; celebrate: [] }>()

const response = ref<Response | null>(null)
const feedback = ref<Feedback | null>(null)
const showHint = ref(false)
const sending = ref(false)
const error = ref('')
const attempt = ref(0) // fuerza a reiniciar el control al reintentar
const uid = useId()
const { show: showRewards } = useRewards()
const { prefs } = usePreferences()
const { enqueue } = useOffline()
const savedOffline = ref(false)
const stem = ref<HTMLElement>()

async function check() {
  if (!response.value) {
    error.value = 'Completa tu respuesta antes de comprobar.'
    return
  }
  error.value = ''
  sending.value = true
  try {
    const res = await $fetch<Feedback & { rewards?: Rewards; next?: { box: number; dueDate: string; mastered: boolean }; adaptive?: AdaptiveInfo }>(props.endpoint, {
      method: 'POST',
      body: { questionId: props.question.id, response: response.value },
    })
    feedback.value = res
    showRewards(res.rewards)
    emit('answered', { id: props.question.id, correct: res.correct, next: res.next, adaptive: res.adaptive })
    if (feedback.value.correct) emit('celebrate')
  } catch (e) {
    if (isNetworkError(e)) {
      // Sin conexión: la respuesta se guarda en el dispositivo y se califica al reconectar.
      try {
        await enqueue({ url: props.endpoint, method: 'POST', body: { questionId: props.question.id, response: response.value }, label: 'Respuesta de práctica' })
        savedOffline.value = true
        emit('answered', { id: props.question.id, correct: false, offline: true })
      } catch {
        error.value = 'No hay conexión y no pudimos guardar tu respuesta en este dispositivo. Intenta de nuevo con internet.'
      }
    } else {
      error.value = apiError(e).message
    }
  } finally {
    sending.value = false
  }
}

function retry() {
  feedback.value = null
  response.value = null
  attempt.value++
}
</script>

<template>
  <article class="pixel-frame flex flex-col gap-4 p-5" :aria-labelledby="`${uid}-stem`">
    <p class="text-xs font-bold uppercase tracking-wide text-muted">Pregunta {{ index }} de {{ total }}<template v-if="label"> · {{ label }}</template></p>
    <div :id="`${uid}-stem`" ref="stem" class="prose-pixel !max-w-none" v-html="question.stemHtml" />
    <ReadAloud v-if="prefs.ttsEnabled" :target="() => stem" compact label="Escuchar la pregunta" />

    <QuizQuestionInput :key="attempt" :question="question" :labelledby="`${uid}-stem`" :disabled="!!feedback || savedOffline" :solution="feedback?.correct === false ? null : feedback?.solution" @change="response = $event" />

    <div v-if="question.hintHtml && !feedback" class="text-sm">
      <button type="button" class="underline text-muted hover:text-text" :aria-expanded="showHint" @click="showHint = !showHint">
        {{ showHint ? 'Ocultar pista' : 'Ver una pista' }}
      </button>
      <div v-if="showHint" class="mt-2 rounded border-2 border-dashed border-info/50 p-3 text-info" v-html="question.hintHtml" />
    </div>

    <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>

    <!-- Retroalimentación: anunciada por lectores de pantalla -->
    <div aria-live="polite">
      <div v-if="savedOffline" class="rounded border-2 border-info/70 bg-info/10 p-4 text-sm text-info">
        <strong>Respuesta guardada sin conexión.</strong> Cuando vuelvas a tener internet la enviaremos y verás si es correcta en tu repaso y tu progreso.
      </div>
      <div v-else-if="feedback" class="flex flex-col gap-2 rounded border-2 p-4" :class="feedback.correct ? 'border-accent/70 bg-accent/10' : 'border-warning/70 bg-warning/10'">
        <p class="font-bold" :class="feedback.correct ? 'text-accent' : 'text-warning'">
          {{ feedback.correct ? '¡Correcto! Muy bien.' : 'Casi. Revisemos juntos.' }}
        </p>
        <div class="prose-pixel !max-w-none text-sm" v-html="feedback.explanationHtml" />
        <QuizSolutionText v-if="!feedback.correct" :question="question" :solution="feedback.solution" />
      </div>
    </div>

    <div class="flex flex-wrap gap-3">
      <button v-if="!feedback && !savedOffline" type="button" class="btn btn-primary" :disabled="sending" @click="check">{{ sending ? 'Revisando…' : 'Comprobar' }}</button>
      <button v-else-if="feedback && !feedback.correct && allowRetry" type="button" class="btn btn-secondary" @click="retry">Intentar de nuevo</button>
      <slot name="after" :feedback="feedback" />
    </div>
    <QuizReportQuestion v-if="feedback" :question-id="question.id" />
  </article>
</template>
