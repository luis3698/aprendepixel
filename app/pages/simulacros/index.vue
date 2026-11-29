<script setup lang="ts">
useSeoMeta({ title: 'Simulacros', description: 'Simulacros de práctica tipo Saber 11 con resultados por área y competencia.' })

type List = {
  tests: { key: string; title: string; minGrade: number | null; maxGrade: number | null; timeLimitSeconds: number | null; questionCount: number; last: { pct: number; submittedAt: string | null } | null }[]
}
const { user } = useAuth()
const { data, error, refresh } = await useFetch<List>('/api/tests', { query: { type: 'mock_exam' } })
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Simulacros</h1>
      <CursosNav />
      <p class="mt-2 max-w-prose text-muted">
        Practica con preguntas en el estilo de las cinco pruebas de Saber 11, con tiempo límite y resultados por área y competencia.
      </p>
      <UiAlert tone="info">
        Son simulacros de práctica creados por AprendePixel: no usan preguntas ni la escala del ICFES y no predicen tu resultado oficial.
      </UiAlert>
    </header>

    <UiAlert v-if="error" tone="error">No pudimos cargar los simulacros. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

    <ul v-else class="grid gap-4 md:grid-cols-2">
      <li v-for="t in data?.tests" :key="t.key" class="pixel-frame relative flex flex-col gap-3 p-5">
        <p class="text-xs font-bold text-accent">Recomendado para {{ t.minGrade }}.º y {{ t.maxGrade }}.º</p>
        <h2 class="text-xl font-bold">
          <NuxtLink :to="user ? `/simulacros/${t.key}` : { path: '/acceso', query: { volver: `/simulacros/${t.key}` } }" class="after:absolute after:inset-0 hover:text-accent">{{ t.title }}</NuxtLink>
        </h2>
        <p class="text-sm text-muted">{{ t.questionCount }} preguntas · {{ t.timeLimitSeconds ? `${Math.round(t.timeLimitSeconds / 60)} minutos` : 'sin límite' }}</p>
        <p v-if="t.last" class="text-sm">Tu último resultado: <strong>{{ t.last.pct }}%</strong></p>
        <p v-if="!user" class="text-xs text-muted">Ingresa para presentarlo.</p>
      </li>
    </ul>
  </div>
</template>
