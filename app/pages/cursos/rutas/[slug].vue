<script setup lang="ts">
type PathDetail = {
  slug: string
  title: string
  summary: string
  descriptionHtml: string
  pct: number | null
  nextSlug: string | null
  courses: {
    slug: string
    title: string
    summary: string
    minutes: number
    areaName: string
    areaColor: string
    position: number
    grades: number[]
    lessonCount: number
    progress: { pct: number; completed: boolean; enrolled: boolean } | null
  }[]
}
const route = useRoute()
const { data: path, error } = await useFetch<PathDetail>(`/api/paths/${route.params.slug}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Ruta no encontrada', fatal: true })
useSeoMeta({ title: () => path.value?.title ?? 'Ruta', description: () => path.value?.summary })

const gradeLabel = (g: number[]) => (g.length === 1 ? `${g[0]}.º` : `${g[0]}.º a ${g.at(-1)}.º`)
</script>

<template>
  <div v-if="path" class="mx-auto flex max-w-3xl flex-col gap-6">
    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/cursos/rutas" class="underline hover:text-text">Rutas</NuxtLink> › {{ path.title }}
    </nav>

    <header class="pixel-frame flex flex-col gap-3 p-6">
      <p class="text-sm font-bold text-accent">Ruta de aprendizaje · {{ path.courses.length }} cursos</p>
      <h1 class="text-3xl font-bold">{{ path.title }}</h1>
      <div class="prose-pixel text-muted" v-html="path.descriptionHtml" />
      <div v-if="path.pct !== null" class="flex flex-col gap-1">
        <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="path.pct" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso en la ruta">
          <div class="h-full bg-accent" :style="{ width: `${path.pct}%` }" />
        </div>
        <p class="text-sm text-muted">{{ path.pct }}% de la ruta completada</p>
      </div>
      <NuxtLink v-if="path.nextSlug" :to="`/cursos/${path.nextSlug}`" class="btn btn-primary self-start">
        {{ path.pct ? 'Continuar la ruta' : 'Empezar la ruta' }}
      </NuxtLink>
      <p v-else-if="path.pct === 100" class="font-bold text-accent">🏆 ¡Completaste toda la ruta!</p>
    </header>

    <!-- Línea de cursos: una lista ordenada (accesible) con un trazo decorativo -->
    <ol class="relative flex flex-col gap-4 pl-10 before:absolute before:bottom-4 before:left-4 before:top-4 before:border-l-4 before:border-dashed before:border-border" aria-label="Cursos de la ruta en orden">
      <li v-for="c in path.courses" :key="c.slug" class="relative">
        <span
          class="pixel-title absolute -left-10 top-4 flex size-8 items-center justify-center rounded-sm border-2 text-xs"
          :class="c.progress?.completed ? 'border-accent bg-accent text-accent-ink' : c.slug === path.nextSlug ? 'border-accent bg-bg text-accent' : 'border-border bg-bg text-muted'"
          aria-hidden="true"
        >{{ c.progress?.completed ? '✓' : c.position }}</span>
        <article class="pixel-frame relative flex flex-col gap-2 p-4" :class="c.slug === path.nextSlug && '!border-accent'">
          <p class="text-xs font-bold" :style="{ color: c.areaColor }">{{ c.areaName }} · {{ gradeLabel(c.grades) }} grado</p>
          <h2 class="text-lg font-bold">
            <NuxtLink :to="`/cursos/${c.slug}`" class="after:absolute after:inset-0 hover:text-accent">{{ c.position }}. {{ c.title }}</NuxtLink>
          </h2>
          <p class="text-sm text-muted">{{ c.summary }}</p>
          <p class="text-xs text-muted">
            {{ c.lessonCount }} lecciones · {{ Math.round(c.minutes / 6) / 10 }} h
            <template v-if="c.progress"> · <strong :class="c.progress.completed ? 'text-accent' : 'text-text'">{{ c.progress.completed ? 'Completado' : `${c.progress.pct}%` }}</strong></template>
            <span v-if="c.slug === path.nextSlug" class="ml-1 text-accent"> · Siguiente</span>
          </p>
        </article>
      </li>
    </ol>
  </div>
</template>
