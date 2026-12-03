<script setup lang="ts">
import type { PublicQuestion } from '~/types/learning'
import type { Rewards } from '~/composables/useRewards'

definePageMeta({ middleware: 'auth' })

type Lesson = {
  course: { slug: string; title: string }
  glossary: { term: string; definitionHtml: string }[]
  module: { key: string; title: string; position: number }
  key: string
  title: string
  minutes: number
  contentHtml: string
  completed: boolean
  position: { index: number; total: number }
  prev: string | null
  next: string | null
  moduleQuizKey: string | null
  practice: { key: string; questions: PublicQuestion[] } | null
}

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const key = computed(() => route.params.key as string)
const { data: lesson, error, refresh } = await useFetch<Lesson>(() => `/api/courses/${slug.value}/lessons/${key.value}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Lección no encontrada', fatal: true })
useSeoMeta({ title: () => lesson.value?.title ?? 'Lección' })
// El chat educativo responde sobre esta lección (texto sin HTML, recortado).
provideChatContext(() =>
  lesson.value
    ? { kind: 'lesson', title: lesson.value.title, course: lesson.value.course.title, text: lesson.value.contentHtml.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').slice(0, 6000) }
    : null,
)

const { show: showRewards } = useRewards()
const { enqueue } = useOffline()
const completedOffline = ref(false)
const lessonBody = ref<HTMLElement>()
/** Las lecciones de inglés se leen con voz en inglés. */
const lessonLang = computed(() => (lesson.value?.course.slug.startsWith('ingles') ? 'en-US' : 'es-CO'))
const answered = ref(new Set<string>())
const celebrate = ref(0)
const completing = ref(false)
const completeError = ref('')
const justCompleted = ref(false)
watch(key, () => {
  answered.value = new Set()
  justCompleted.value = false
  completeError.value = ''
})

const practiceTotal = computed(() => lesson.value?.practice?.questions.length ?? 0)
const canComplete = computed(() => answered.value.size >= practiceTotal.value)
const done = computed(() => lesson.value?.completed || justCompleted.value)

function onAnswered(e: { id: string }) {
  answered.value = new Set([...answered.value, e.id])
}

async function complete() {
  completing.value = true
  completeError.value = ''
  try {
    const res = await $fetch<{ rewards?: Rewards }>(`/api/courses/${slug.value}/lessons/${key.value}/complete`, { method: 'POST' })
    showRewards(res.rewards)
    justCompleted.value = true
    celebrate.value++
  } catch (e) {
    if (isNetworkError(e)) {
      await enqueue({ url: `/api/courses/${slug.value}/lessons/${key.value}/complete`, method: 'POST', body: {}, label: 'Lección completada' })
      justCompleted.value = true
      completedOffline.value = true
    } else {
      completeError.value = apiError(e).message
    }
  } finally {
    completing.value = false
  }
}

const nextTo = computed(() => {
  const l = lesson.value
  if (!l) return null
  if (l.moduleQuizKey) return { to: `/cursos/${l.course.slug}/evaluacion/${l.moduleQuizKey}`, label: 'Ir al reto del módulo' }
  if (l.next) return { to: `/cursos/${l.course.slug}/leccion/${l.next}`, label: 'Siguiente lección' }
  return { to: `/cursos/${l.course.slug}`, label: 'Volver al curso' }
})
</script>

<template>
  <section v-if="error && !lesson" class="pixel-frame mx-auto flex max-w-xl flex-col items-center gap-4 p-8 text-center">
    <PixelPixiMascot :size="80" />
    <h1 class="text-xl font-bold">No pudimos cargar la lección</h1>
    <p class="text-muted">Revisa tu conexión e intenta de nuevo. Si descargaste este curso, podrás leerlo sin conexión.</p>
    <button type="button" class="btn btn-primary" @click="() => refresh()">Reintentar</button>
  </section>
  <div v-else-if="lesson" class="mx-auto flex max-w-3xl flex-col gap-6">
    <PixelCelebration :trigger="celebrate" />

    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/cursos" class="underline hover:text-text">Cursos</NuxtLink> ›
      <NuxtLink :to="`/cursos/${lesson.course.slug}`" class="underline hover:text-text">{{ lesson.course.title }}</NuxtLink> ›
      Módulo {{ lesson.module.position }}
    </nav>

    <header class="flex flex-col gap-2">
      <p class="text-sm font-bold text-accent">Lección {{ lesson.position.index }} de {{ lesson.position.total }} · {{ lesson.minutes }} min</p>
      <h1 class="text-3xl font-bold">{{ lesson.title }}</h1>
      <div class="h-2 overflow-hidden rounded-sm bg-surface-2" aria-hidden="true">
        <div class="h-full bg-accent" :style="{ width: `${(lesson.position.index / lesson.position.total) * 100}%` }" />
      </div>
    </header>

    <article class="pixel-frame flex flex-col gap-4 p-6 sm:p-8">
      <ReadAloud :target="() => lessonBody" :lang="lessonLang" label="Escuchar la lección" />
      <div ref="lessonBody" class="prose-pixel" :lang="lessonLang" v-html="lesson.contentHtml" />
    </article>

    <ClientOnly><TutorExplainDifferently :tema="lesson.title" /></ClientOnly>

    <ClientOnly><CursosLessonNotes :course-slug="lesson.course.slug" :lesson-key="lesson.key" :target="() => lessonBody" /></ClientOnly>

    <details v-if="lesson.glossary.length" class="pixel-frame p-5">
      <summary class="cursor-pointer font-bold">📖 Palabras clave de esta lección ({{ lesson.glossary.length }})</summary>
      <div class="mt-4"><CursosGlossaryList :terms="lesson.glossary" /></div>
    </details>

    <section v-if="lesson.practice?.questions.length" aria-labelledby="practica-title" class="flex flex-col gap-4">
      <h2 id="practica-title" class="pixel-title text-base">Practica</h2>
      <p class="text-sm text-muted">Responde para completar la lección. Si te equivocas, lee la explicación y vuelve a intentarlo: no pierdes nada.</p>
      <QuizPracticeQuestion
        v-for="(q, i) in lesson.practice.questions"
        :key="`${lesson.key}-${q.id}`"
        :question="q"
        :index="i + 1"
        :total="lesson.practice.questions.length"
        :endpoint="`/api/courses/${lesson.course.slug}/assessments/${lesson.practice.key}/answer`"
        @answered="onAnswered"
        @celebrate="celebrate++"
      />
    </section>

    <section class="pixel-frame flex flex-col gap-4 p-5" aria-live="polite">
      <template v-if="done">
        <p class="font-bold text-accent">✓ Lección completada</p>
        <p v-if="completedOffline" class="text-sm text-info">Se registrará en tu progreso cuando vuelvas a tener conexión.</p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink v-if="lesson.prev" :to="`/cursos/${lesson.course.slug}/leccion/${lesson.prev}`" class="btn btn-secondary">← Anterior</NuxtLink>
          <NuxtLink v-if="nextTo" :to="nextTo.to" class="btn btn-primary">{{ nextTo.label }} →</NuxtLink>
        </div>
      </template>
      <template v-else>
        <p class="text-sm text-muted">
          {{ practiceTotal ? `Preguntas respondidas: ${answered.size} de ${practiceTotal}` : 'Cuando termines de leer, marca la lección como completada.' }}
        </p>
        <UiAlert v-if="completeError" tone="error">{{ completeError }}</UiAlert>
        <div class="flex flex-wrap gap-3">
          <NuxtLink v-if="lesson.prev" :to="`/cursos/${lesson.course.slug}/leccion/${lesson.prev}`" class="btn btn-secondary">← Anterior</NuxtLink>
          <button type="button" class="btn btn-primary" :disabled="!canComplete || completing" @click="complete">
            {{ completing ? 'Guardando…' : 'Completar lección' }}
          </button>
        </div>
      </template>
    </section>
  </div>
</template>
