<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Diagnóstico inicial' })

type List = {
  grade: number | null
  recommendedKey: string | null
  tests: { key: string; title: string; minGrade: number | null; maxGrade: number | null; questionCount: number; recommended: boolean; last: { pct: number } | null }[]
}
const { data } = await useFetch<List>('/api/tests', { query: { type: 'diagnostic' } })
// Si llega desde una prueba asignada por el docente (?prueba=clave), se preselecciona.
const requested = String(useRoute().query.prueba ?? '')
const selected = ref<string | null>(
  data.value?.tests.some((t) => t.key === requested) ? requested : (data.value?.recommendedKey ?? data.value?.tests[0]?.key ?? null),
)
const band = (t: List['tests'][number]) => (t.minGrade === t.maxGrade ? `${t.minGrade}.º` : `${t.minGrade}.º a ${t.maxGrade}.º`)
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <header class="flex flex-col gap-2">
      <p class="pixel-title text-xs text-accent">Diagnóstico</p>
      <CursosNav />
    </header>

    <section v-if="data && data.tests.length > 1" class="flex flex-col gap-2" aria-labelledby="banda-title">
      <h2 id="banda-title" class="text-sm font-bold text-muted">
        {{ data.recommendedKey ? `Te recomendamos el de tu grado (${data.grade}.º). También puedes elegir otro:` : 'Elige tu nivel:' }}
      </h2>
      <div role="group" aria-labelledby="banda-title" class="flex flex-wrap gap-2">
        <button
          v-for="t in data.tests"
          :key="t.key"
          type="button"
          class="btn !min-h-10 text-sm"
          :class="selected === t.key ? 'btn-primary' : 'btn-secondary'"
          :aria-pressed="selected === t.key"
          @click="selected = t.key"
        >
          {{ band(t) }}<span v-if="t.recommended" class="ml-1">★</span><span v-if="t.last" class="ml-1 text-xs">({{ t.last.pct }}%)</span>
        </button>
      </div>
    </section>

    <PruebasTestRunner v-if="selected" :key="selected" :test-key="selected" />
    <p v-else class="text-muted">Aún no hay diagnósticos disponibles.</p>
  </div>
</template>
