<script setup lang="ts">
useSeoMeta({ title: 'Rutas de aprendizaje', description: 'Secuencias de cursos para avanzar paso a paso hacia una meta.' })

type PathSummary = { slug: string; title: string; summary: string; courseCount: number; lessonCount: number; completedCourses: number; pct: number | null }
const { data: paths, error, refresh } = await useFetch<PathSummary[]>('/api/paths', { default: () => [] })
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Cursos</h1>
      <p class="text-muted">Las rutas agrupan cursos en un orden recomendado para avanzar hacia una meta.</p>
    </header>
    <CursosNav />

    <UiAlert v-if="error" tone="error">No pudimos cargar las rutas. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>
    <p v-else-if="!paths.length" class="text-muted">Pronto publicaremos rutas de aprendizaje.</p>

    <ul v-else class="grid gap-4 md:grid-cols-2">
      <li v-for="p in paths" :key="p.slug" class="pixel-frame relative flex flex-col gap-3 p-5">
        <h2 class="text-xl font-bold">
          <NuxtLink :to="`/cursos/rutas/${p.slug}`" class="after:absolute after:inset-0 hover:text-accent">{{ p.title }}</NuxtLink>
        </h2>
        <p class="flex-1 text-sm text-muted">{{ p.summary }}</p>
        <p class="text-xs text-muted">{{ p.courseCount }} cursos · {{ p.lessonCount }} lecciones</p>
        <div v-if="p.pct !== null" class="flex flex-col gap-1">
          <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="p.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`Progreso en la ruta ${p.title}`">
            <div class="h-full bg-accent" :style="{ width: `${p.pct}%` }" />
          </div>
          <p class="text-xs font-bold text-muted">{{ p.pct }}% · {{ p.completedCourses }} de {{ p.courseCount }} cursos completados</p>
        </div>
      </li>
    </ul>
  </div>
</template>
