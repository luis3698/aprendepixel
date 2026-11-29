<script setup lang="ts">
import type { PublicQuestion } from '~/types/learning'
import type { Rewards } from '~/composables/useRewards'

definePageMeta({ middleware: 'auth' })

type Lesson = {
  course: { slug: string; title: string }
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

const { show: showRewards } = useRewards()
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
    completeError.value = apiError(e).message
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
  <div v-if="lesson" class="mx-auto flex max-w-3xl flex-col gap-6">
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

    <article class="pixel-frame p-6 sm:p-8">
      <div class="prose-pixel" v-html="lesson.contentHtml" />
    </article>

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
