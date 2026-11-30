<script setup lang="ts">
import type { CourseSummary } from '~/types/learning'

useSeoMeta({ title: 'Mapa de mundos', description: 'Explora cada área como un mundo pixel art con estaciones por grado.' })

/**
 * Mapa de mundos: cada área es un "mundo" y cada banda de grados una estación.
 * Visualmente es un camino pixel art; semánticamente es una lista ordenada de enlaces (accesible con teclado y lector de pantalla).
 */
const { data: courses, error, refresh } = await useFetch<CourseSummary[]>('/api/courses', { default: () => [] })

const BANDS = [
  { label: '1.º a 3.º', from: 1, to: 3 },
  { label: '4.º a 5.º', from: 4, to: 5 },
  { label: '6.º a 8.º', from: 6, to: 8 },
  { label: '9.º a 11.º', from: 9, to: 11 },
]

const worlds = computed(() =>
  AREAS.map((area) => {
    const own = courses.value.filter((c) => c.areaCode === area.code)
    const stations = BANDS.map((band) => ({
      band,
      courses: own.filter((c) => Math.min(...c.grades) >= band.from && Math.min(...c.grades) <= band.to),
    }))
    const done = own.filter((c) => c.progress?.completed).length
    return { area, stations, total: own.length, done }
  }),
)

function stateOf(c: CourseSummary) {
  if (c.progress?.completed) return 'done'
  if (c.progress?.enrolled) return 'progress'
  return 'new'
}
const stateLabel = { done: 'completado', progress: 'en progreso', new: 'sin empezar' } as const
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Cursos</h1>
      <CursosNav />
      <p class="mt-2 text-muted">Cada área es un mundo. Avanza por sus estaciones, desde 1.º hasta 11.º grado.</p>
    </header>

    <UiAlert v-if="error" tone="error">No pudimos cargar el mapa. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

    <div v-else class="grid gap-6 lg:grid-cols-2">
      <section
        v-for="w in worlds"
        :key="w.area.code"
        class="pixel-frame overflow-hidden"
        :aria-labelledby="`mundo-${w.area.code}`"
      >
        <!-- Encabezado del mundo con paisaje pixel decorativo -->
        <div class="world-sky relative h-20 border-b-2 border-border" :style="{ '--world': w.area.color }" aria-hidden="true">
          <span class="world-hills absolute inset-x-0 bottom-0 h-8" />
        </div>
        <div class="flex flex-col gap-4 p-5">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h2 :id="`mundo-${w.area.code}`" class="pixel-title text-sm" :style="{ color: w.area.color }">{{ w.area.world }}</h2>
            <p class="text-xs text-muted">{{ w.area.nameTeen }} · {{ w.done }}/{{ w.total }} cursos completados</p>
          </div>

          <ol class="world-path flex flex-col gap-3" :style="{ '--world': w.area.color }">
            <li v-for="(s, i) in w.stations" :key="s.band.label" class="relative flex items-start gap-3" :class="i % 2 ? 'sm:ml-10' : ''">
              <span
                class="pixel-title z-10 mt-1 flex size-8 shrink-0 items-center justify-center rounded-sm border-2 text-xs"
                :class="s.courses.length ? 'border-[var(--world)] bg-bg' : 'border-border bg-surface-2 text-muted'"
                aria-hidden="true"
              >{{ i + 1 }}</span>
              <div class="flex-1">
                <p class="text-xs font-bold text-muted">Estación {{ i + 1 }} · {{ s.band.label }} grado</p>
                <ul v-if="s.courses.length" class="mt-1 flex flex-col gap-1">
                  <li v-for="c in s.courses" :key="c.slug">
                    <NuxtLink :to="`/cursos/${c.slug}`" class="group flex items-center gap-2 rounded px-2 py-1 hover:bg-surface-2">
                      <span
                        class="size-3 shrink-0 rounded-sm border-2"
                        :class="{
                          'border-accent bg-accent': stateOf(c) === 'done',
                          'border-warning bg-warning/50': stateOf(c) === 'progress',
                          'border-border': stateOf(c) === 'new',
                        }"
                        aria-hidden="true"
                      />
                      <span class="font-bold group-hover:text-accent">{{ c.title }}</span>
                      <span class="sr-only">({{ stateLabel[stateOf(c)] }})</span>
                      <span v-if="c.progress && !c.progress.completed" class="ml-auto text-xs text-muted" aria-hidden="true">{{ c.progress.pct }}%</span>
                      <span v-else-if="c.progress?.completed" class="ml-auto text-xs text-accent" aria-hidden="true">✓</span>
                    </NuxtLink>
                  </li>
                </ul>
                <p v-else class="mt-1 px-2 text-sm text-muted">Próximamente</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </div>

    <p class="flex flex-wrap gap-4 text-xs text-muted">
      <span><span class="mr-1 inline-block size-3 rounded-sm bg-accent align-middle" />Completado</span>
      <span><span class="mr-1 inline-block size-3 rounded-sm border-2 border-warning bg-warning/50 align-middle" />En progreso</span>
      <span><span class="mr-1 inline-block size-3 rounded-sm border-2 border-border align-middle" />Sin empezar</span>
    </p>
  </div>
</template>

<style scoped>
/* Paisaje pixel: cielo con cuadrícula y colinas escalonadas del color del mundo (decorativo y estático). */
.world-sky {
  background:
    linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 12px 12px,
    linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 12px 12px,
    linear-gradient(to bottom, var(--world-top), var(--world-bottom));
}
.world-hills {
  background: var(--world);
  opacity: 0.55;
  clip-path: polygon(0 60%, 8% 60%, 8% 30%, 16% 30%, 16% 50%, 28% 50%, 28% 10%, 36% 10%, 36% 40%, 50% 40%, 50% 20%, 62% 20%, 62% 55%, 74% 55%, 74% 25%, 86% 25%, 86% 45%, 100% 45%, 100% 100%, 0 100%);
}
/* Camino punteado entre estaciones */
.world-path {
  position: relative;
}
.world-path::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 1rem;
  bottom: 1rem;
  border-left: 3px dashed color-mix(in srgb, var(--world) 45%, transparent);
}
@media (min-width: 640px) {
  .world-path::before {
    left: 35px;
  }
}
</style>
