<script setup lang="ts">
import type { CourseSummary } from '~/types/learning'

const props = defineProps<{ course: CourseSummary }>()

const gradeLabel = computed(() => {
  const g = props.course.grades
  if (!g.length) return ''
  return g.length === 1 ? `${g[0]}.º` : `${g[0]}.º a ${g.at(-1)}.º`
})
const areaName = computed(() => (Math.max(...props.course.grades) <= 5 ? props.course.areaKids : props.course.areaTeen))
const hours = computed(() => {
  const m = props.course.estimatedMinutes
  return m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`
})
</script>

<template>
  <article class="pixel-frame relative flex h-full flex-col gap-3 p-5" :style="{ borderTopColor: course.areaColor, borderTopWidth: '6px' }">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
      <span :style="{ color: course.areaColor }">{{ areaName }}</span>
      <span class="text-muted">· {{ gradeLabel }} grado</span>
      <span v-if="course.isDemo" class="badge-demo ml-auto">Demo</span>
    </div>
    <h3 class="text-lg font-bold leading-snug">
      <NuxtLink :to="`/cursos/${course.slug}`" class="after:absolute after:inset-0 hover:text-accent">{{ course.title }}</NuxtLink>
    </h3>
    <p class="flex-1 text-sm text-muted">{{ course.summary }}</p>
    <dl class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
      <div><dt class="sr-only">Duración</dt><dd>⏱ {{ hours }}</dd></div>
      <div><dt class="sr-only">Lecciones</dt><dd>{{ course.lessonCount }} lecciones</dd></div>
      <div>
        <dt class="sr-only">Dificultad</dt>
        <dd :aria-label="`Dificultad ${course.difficulty} de 5`">
          <span v-for="i in 5" :key="i" aria-hidden="true" :class="i <= course.difficulty ? 'text-accent' : 'text-border'">■</span>
        </dd>
      </div>
    </dl>
    <div v-if="course.progress" class="flex flex-col gap-1">
      <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="course.progress.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`Progreso del curso ${course.title}`">
        <div class="h-full bg-accent" :style="{ width: `${course.progress.pct}%` }" />
      </div>
      <p class="text-xs font-bold" :class="course.progress.completed ? 'text-accent' : 'text-muted'">
        {{ course.progress.completed ? '¡Completado!' : `${course.progress.pct}% completado` }}
      </p>
    </div>
  </article>
</template>
