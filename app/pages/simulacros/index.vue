<script setup lang="ts">
useSeoMeta({ title: 'Simulacros', description: 'Pruebas de práctica tipo Saber 3.º, 5.º, 9.º y 11, con tiempo límite y resultados por área.' })

type Test = {
  key: string
  title: string
  minGrade: number | null
  maxGrade: number | null
  timeLimitSeconds: number | null
  questionCount: number
  recommended: boolean
  last: { pct: number; submittedAt: string | null } | null
}
const { user } = useAuth()
const { data, error, refresh } = await useFetch<{ grade: number | null; tests: Test[] }>('/api/tests', { query: { type: 'mock_exam' } })

/** Primaria y básica (3.º a 9.º), Saber 11 completo y Saber 11 por área (claves «saber11-…»). */
const groups = computed(() => {
  const tests = data.value?.tests ?? []
  return [
    { id: 'basica', title: 'Primaria y secundaria básica', intro: 'Práctica para los grados que presentan Saber 3.º, 5.º y 9.º (y un puente para 4.º).', tests: tests.filter((t) => (t.maxGrade ?? 11) <= 9) },
    {
      id: 'media',
      title: 'Saber 11 · Simulacro completo',
      intro: 'Como el examen real: 254 preguntas de las cinco pruebas en dos sesiones de 4 h 30 min (120 y 134 preguntas). Puedes presentarlas en días distintos.',
      tests: tests.filter((t) => (t.maxGrade ?? 11) > 9 && !t.key.startsWith('saber11-')),
    },
    {
      id: 'areas',
      title: 'Saber 11 · Simulacros por área',
      intro: 'Cada prueba con la misma cantidad de preguntas que en el examen real: Lectura Crítica 41, Matemáticas 50, Sociales y Ciudadanas 50, Ciencias Naturales 58 e Inglés 55.',
      tests: tests.filter((t) => t.key.startsWith('saber11-')),
    },
  ].filter((g) => g.tests.length)
})
const gradeText = (t: Test) => (!t.minGrade ? '' : t.maxGrade && t.maxGrade !== t.minGrade ? `${t.minGrade}.º y ${t.maxGrade}.º` : `${t.minGrade}.º`)
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Simulacros</h1>
      <CursosNav />
      <p class="mt-2 max-w-prose text-muted">
        Pruebas de práctica con tiempo límite, en el estilo de las pruebas Saber, con resultados por área y competencia y la explicación de cada pregunta.
      </p>
      <UiAlert tone="info">
        Son pruebas de práctica creadas por AprendePixel: no usan preguntas ni la escala del ICFES y no predicen tu resultado oficial.
      </UiAlert>
    </header>

    <UiAlert v-if="error" tone="error">No pudimos cargar los simulacros. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

    <template v-else>
    <section v-for="g in groups" :key="g.id" class="flex flex-col gap-3" :aria-labelledby="`grupo-${g.id}`">
      <div>
        <h2 :id="`grupo-${g.id}`" class="text-lg font-bold">{{ g.title }}</h2>
        <p class="text-sm text-muted">{{ g.intro }}</p>
      </div>
      <ul class="grid gap-4 md:grid-cols-2">
        <li v-for="t in g.tests" :key="t.key" class="pixel-frame relative flex flex-col gap-3 p-5" :class="t.recommended && 'border-accent'">
          <p class="flex flex-wrap items-center gap-2 text-xs font-bold text-accent">
            <span>Para {{ gradeText(t) }} grado</span>
            <span v-if="t.recommended" class="rounded bg-accent px-2 py-0.5 text-accent-ink">Recomendada para ti</span>
          </p>
          <h3 class="text-xl font-bold">
            <NuxtLink :to="user ? `/simulacros/${t.key}` : { path: '/acceso', query: { volver: `/simulacros/${t.key}` } }" class="after:absolute after:inset-0 hover:text-accent">{{ t.title }}</NuxtLink>
          </h3>
          <p class="text-sm text-muted">{{ t.questionCount }} preguntas · {{ t.timeLimitSeconds ? `${Math.round(t.timeLimitSeconds / 60)} minutos` : 'sin límite' }}</p>
          <p v-if="t.last" class="text-sm">Tu último resultado: <strong>{{ t.last.pct }}%</strong></p>
          <p v-if="!user" class="text-xs text-muted">Ingresa para presentarla.</p>
        </li>
      </ul>
    </section>
    </template>
  </div>
</template>
