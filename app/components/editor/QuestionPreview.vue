<script setup lang="ts">
import type { EditorQuestion } from '~/types/learning'

/** Pregunta tal como la verá el estudiante, más su respuesta y explicación (solo editores). */
const props = defineProps<{ q: EditorQuestion; index: number }>()

/** En los ejercicios donde el estudiante responde con la figura, se dibuja la respuesta correcta. */
const solvedWidget = computed(() => {
  const w = props.q.widget
  const v = props.q.correctValue
  if (!w || props.q.type !== 'numeric' || v === null) return w
  if (w.kind === 'number_line') return { ...w, point: v }
  if (w.kind === 'fraction') return { ...w, shaded: v }
  if (w.ask === undefined) return w
  return { ...w, ask: undefined, bars: w.bars.map((b, i) => (i === w.ask ? { ...b, value: v } : b)) }
})

const TYPE_LABELS: Record<string, string> = {
  single_choice: 'Selección única',
  multi_choice: 'Selección múltiple',
  true_false: 'Verdadero o falso',
  matching: 'Emparejar',
  ordering: 'Ordenar',
  numeric: 'Numérica',
  short_text: 'Respuesta corta',
}
</script>

<template>
  <article class="flex flex-col gap-3 rounded border-2 border-border p-4">
    <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
      <span class="font-bold text-text">{{ index }}.</span>
      <code>{{ q.key }}</code>
      <span>{{ TYPE_LABELS[q.type] ?? q.type }}</span>
      <span :aria-label="`Dificultad ${q.difficulty} de 5`">{{ '★'.repeat(q.difficulty) }}{{ '☆'.repeat(5 - q.difficulty) }}</span>
      <span v-if="q.widget" class="text-info">Ejercicio interactivo</span>
      <NuxtLink v-if="q.openReports" to="/editor/reportes" class="font-bold text-warning underline">⚑ {{ q.openReports }} {{ q.openReports === 1 ? 'reporte' : 'reportes' }}</NuxtLink>
    </p>
    <div class="prose-pixel !max-w-none" v-html="q.stemHtml" />
    <div v-if="solvedWidget" class="flex flex-col gap-1">
      <QuizInteractiveWidget :widget="solvedWidget" :interactive="false" />
      <p v-if="q.type === 'numeric'" class="text-xs text-muted">La figura muestra la respuesta correcta; el estudiante la ve vacía y la construye.</p>
    </div>
    <div class="rounded border-2 border-accent/50 bg-accent/5 p-3 text-sm">
      <p class="font-bold text-accent">Respuesta registrada</p>
      <ul class="mt-1">
        <li v-for="(a, i) in q.answer" :key="i">{{ a }}</li>
      </ul>
      <div class="prose-pixel mt-2 !max-w-none text-muted" v-html="q.explanationHtml" />
      <div v-if="q.hintHtml" class="mt-2 text-info">
        <span class="font-bold">Pista:</span>
        <span v-html="q.hintHtml" />
      </div>
    </div>
  </article>
</template>
