<script setup lang="ts">
import type { PublicQuestion } from '~/types/learning'
import { REVIEW_RULES } from '#shared/utils/review'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Repaso' })

type Review = {
  counts: { due: number; upcoming: number; mastered: number; nextDate: string | null }
  boxes: { box: number; count: number }[]
  items: { question: PublicQuestion; box: number; course: { title: string; slug: string } | null }[]
}
const { data, error, refresh } = await useFetch<Review>('/api/review')

const results = ref(new Map<string, { correct: boolean; next?: { box: number; dueDate: string; mastered: boolean } }>())
const celebrate = ref(0)
const finished = computed(() => !!data.value?.items.length && results.value.size >= data.value.items.length)
const correctCount = computed(() => [...results.value.values()].filter((r) => r.correct).length)

function onAnswered(e: { id: string; correct: boolean; next?: { box: number; dueDate: string; mastered: boolean } }) {
  results.value = new Map(results.value).set(e.id, e)
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
function nextLabel(n?: { box: number; dueDate: string; mastered: boolean }) {
  if (!n) return ''
  if (n.mastered) return '🏆 ¡Dominada! Sale de tu repaso.'
  return `Volverá el ${fmt(n.dueDate)} (caja ${n.box} de 5).`
}

async function newSession() {
  results.value = new Map()
  await refresh()
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <PixelCelebration :trigger="celebrate" />
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Repaso inteligente</h1>
      <CursosNav />
      <p class="mt-2 text-muted">Las preguntas que fallaste vuelven en el momento justo para que no las olvides.</p>
    </header>

    <UiAlert v-if="error" tone="error">No pudimos cargar tu repaso. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

    <template v-else-if="data">
      <!-- Cajas Leitner -->
      <section class="pixel-frame p-5" aria-labelledby="cajas-title">
        <h2 id="cajas-title" class="text-sm font-bold uppercase tracking-wide text-muted">Tus cajas de repaso</h2>
        <ol class="mt-3 grid grid-cols-5 gap-2 text-center">
          <li v-for="b in data.boxes" :key="b.box" class="rounded border-2 border-border p-2">
            <span class="block text-xs text-muted">Caja {{ b.box }}</span>
            <span class="pixel-title block text-sm" :class="b.count ? 'text-accent' : 'text-border'">{{ b.count }}</span>
          </li>
        </ol>
        <p class="mt-3 text-sm text-muted">
          Para hoy: <strong class="text-text">{{ data.counts.due }}</strong> · Programadas: {{ data.counts.upcoming }} · Dominadas: {{ data.counts.mastered }}
        </p>
      </section>

      <!-- Sin pendientes -->
      <section v-if="!data.items.length" class="pixel-frame flex flex-col items-center gap-3 p-8 text-center">
        <PixelPixiMascot :size="80" mood="happy" />
        <h2 class="text-xl font-bold">¡Estás al día!</h2>
        <p class="max-w-md text-muted">
          <template v-if="data.counts.nextDate">Tu próximo repaso es el {{ fmt(data.counts.nextDate) }}.</template>
          <template v-else>Cuando falles una pregunta en una práctica o reto, aparecerá aquí para repasarla.</template>
        </p>
        <NuxtLink to="/cursos" class="btn btn-primary">Seguir aprendiendo</NuxtLink>
      </section>

      <!-- Sesión -->
      <section v-else class="flex flex-col gap-4" aria-label="Preguntas para repasar">
        <QuizPracticeQuestion
          v-for="(item, i) in data.items"
          :key="item.question.id"
          :question="item.question"
          :index="i + 1"
          :total="data.items.length"
          :label="item.course?.title"
          endpoint="/api/review/answer"
          :allow-retry="false"
          @answered="onAnswered"
          @celebrate="celebrate++"
        >
          <template #after>
            <p v-if="results.get(item.question.id)" class="self-center text-sm text-muted">{{ nextLabel(results.get(item.question.id)?.next) }}</p>
          </template>
        </QuizPracticeQuestion>

        <div v-if="finished" class="pixel-frame flex flex-col items-center gap-3 p-6 text-center" aria-live="polite">
          <p class="pixel-title text-sm text-accent">¡Sesión terminada!</p>
          <p class="text-muted">Acertaste {{ correctCount }} de {{ data.items.length }}. Las que fallaste volverán mañana.</p>
          <button type="button" class="btn btn-secondary" @click="newSession">Ver si hay más</button>
        </div>
      </section>

      <section class="pixel-frame p-5" aria-labelledby="como-title">
        <h2 id="como-title" class="font-bold">¿Cómo funciona?</h2>
        <ul class="mt-2 list-disc pl-5 text-sm text-muted">
          <li v-for="r in REVIEW_RULES" :key="r">{{ r }}</li>
          <li>El repaso no da puntos: es para aprender, no para competir.</li>
        </ul>
      </section>
    </template>
  </div>
</template>
