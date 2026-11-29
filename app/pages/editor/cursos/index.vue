<script setup lang="ts">
/** Panel de editores: lista de cursos por estado editorial. */
definePageMeta({ middleware: ['auth', 'role'], role: 'editor' })
useSeoMeta({ title: 'Cursos · Panel de editores' })

type Row = {
  slug: string
  title: string
  status: CourseStatus
  version: string
  area: string
  areaColor: string
  grades: number[]
  lessonCount: number
  openReports: number
  lastEvent: { action: string; at: string } | null
  updatedAt: string
}
const { data, error } = await useFetch<{ courses: Row[] }>('/api/editor/courses')

const filter = ref<CourseStatus | 'all'>('all')
const TABS: { value: CourseStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'draft', label: COURSE_STATUS_LABELS.draft },
  { value: 'review', label: COURSE_STATUS_LABELS.review },
  { value: 'published', label: COURSE_STATUS_LABELS.published },
  { value: 'archived', label: COURSE_STATUS_LABELS.archived },
]
const countOf = (s: CourseStatus | 'all') => (s === 'all' ? (data.value?.courses.length ?? 0) : (data.value?.courses.filter((c) => c.status === s).length ?? 0))
const shown = computed(() => (data.value?.courses ?? []).filter((c) => filter.value === 'all' || c.status === filter.value))
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' })
const gradeText = (g: number[]) => (!g.length ? '' : g.length === 1 ? `${g[0]}.º` : `${g[0]}.º–${g[g.length - 1]}.º`)
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <EditorNav />
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-base">Cursos</h1>
      <p class="text-muted">
        Flujo editorial: <strong>Borrador</strong> → <strong>En revisión</strong> → <strong>Publicado</strong>.
        Solo los cursos publicados los ven estudiantes y docentes. Una segunda persona del equipo editorial aprueba cada curso.
      </p>
    </header>

    <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
      <button
        v-for="t in TABS"
        :key="t.value"
        type="button"
        class="btn !min-h-9 text-sm"
        :class="filter === t.value ? 'btn-primary' : 'btn-secondary'"
        :aria-pressed="filter === t.value"
        @click="filter = t.value"
      >
        {{ t.label }} ({{ countOf(t.value) }})
      </button>
    </div>

    <UiAlert v-if="error" tone="error">No pudimos cargar los cursos. {{ apiError(error).message }}</UiAlert>
    <p v-else-if="!shown.length" class="pixel-frame p-6 text-center text-muted">No hay cursos en este estado.</p>

    <ul class="flex flex-col gap-3">
      <li v-for="c in shown" :key="c.slug" class="pixel-frame flex flex-wrap items-center gap-4 p-4">
        <div class="min-w-56 flex-1">
          <p class="text-xs font-bold" :style="{ color: c.areaColor }">{{ c.area }} · {{ gradeText(c.grades) }}</p>
          <NuxtLink :to="`/editor/cursos/${c.slug}`" class="text-lg font-bold underline-offset-4 hover:underline">{{ c.title }}</NuxtLink>
          <p class="text-xs text-muted">
            {{ c.lessonCount }} {{ c.lessonCount === 1 ? 'lección' : 'lecciones' }} · versión {{ c.version }}
            <template v-if="c.lastEvent"> · último movimiento: {{ fmt(c.lastEvent.at) }}</template>
          </p>
        </div>
        <span v-if="c.openReports" class="text-sm font-bold text-warning">⚑ {{ c.openReports }} {{ c.openReports === 1 ? 'reporte' : 'reportes' }}</span>
        <EditorStatusBadge :status="c.status" />
        <NuxtLink :to="`/editor/cursos/${c.slug}`" class="btn btn-secondary !min-h-9 text-sm">Revisar</NuxtLink>
      </li>
    </ul>
  </div>
</template>
