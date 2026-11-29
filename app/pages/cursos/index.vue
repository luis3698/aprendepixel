<script setup lang="ts">
import type { CourseSummary } from '~/types/learning'

useSeoMeta({ title: 'Cursos', description: 'Explora cursos gratuitos por área, grado, dificultad y duración.' })

const route = useRoute()
const router = useRouter()
const { user } = useAuth()

// Los filtros viven en la URL (se pueden compartir y sobreviven a recargas). Sin datos personales.
const filters = reactive({
  area: (route.query.area as string) ?? '',
  grade: (route.query.grado as string) ?? '',
  difficulty: (route.query.dificultad as string) ?? '',
  maxMinutes: (route.query.duracion as string) ?? '',
  q: (route.query.q as string) ?? '',
})
const search = ref(filters.q)
let t: ReturnType<typeof setTimeout> | undefined
watch(search, (v) => {
  clearTimeout(t)
  t = setTimeout(() => (filters.q = v), 300)
})

const query = computed(() => Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== '')))
watch(query, (q) => {
  router.replace({
    query: { area: q.area, grado: q.grade, dificultad: q.difficulty, duracion: q.maxMinutes, q: q.q },
  })
})

const { data: courses, status, error, refresh } = await useFetch<CourseSummary[]>('/api/courses', { query, default: () => [] })

/** Recomendación por grado (RF-14) sin bloquear la exploración: es un atajo, no un filtro obligatorio. */
const myGrade = computed(() => user.value?.profile?.gradeNumber ?? null)

const hasFilters = computed(() => Object.keys(query.value).length > 0)
function clearFilters() {
  Object.assign(filters, { area: '', grade: '', difficulty: '', maxMinutes: '', q: '' })
  search.value = ''
}
const selectClass = 'min-h-11 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent'
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Cursos</h1>
      <CursosNav />
      <p class="mt-2 text-muted">Todos los cursos son gratuitos. Filtra por área, grado, dificultad o duración.</p>
      <button
        v-if="myGrade"
        type="button"
        class="btn btn-secondary self-start !min-h-10 text-sm"
        :aria-pressed="filters.grade === String(myGrade)"
        :class="filters.grade === String(myGrade) && '!border-accent !text-accent'"
        @click="filters.grade = filters.grade === String(myGrade) ? '' : String(myGrade)"
      >
        ★ Para mi grado ({{ myGrade }}.º)
      </button>
    </header>

    <form class="pixel-frame grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-5" role="search" @submit.prevent>
      <div class="flex flex-col gap-1 lg:col-span-1">
        <label for="f-q" class="text-sm font-bold">Buscar</label>
        <input id="f-q" v-model="search" type="search" placeholder="Ej. fracciones" :class="selectClass">
      </div>
      <div class="flex flex-col gap-1">
        <label for="f-area" class="text-sm font-bold">Área</label>
        <select id="f-area" v-model="filters.area" :class="selectClass">
          <option value="">Todas</option>
          <option v-for="a in AREAS" :key="a.code" :value="a.code">{{ a.nameTeen }}</option>
        </select>
      </div>
      <div class="flex flex-col gap-1">
        <label for="f-grade" class="text-sm font-bold">Grado</label>
        <select id="f-grade" v-model="filters.grade" :class="selectClass">
          <option value="">Todos</option>
          <option v-for="g in 11" :key="g" :value="String(g)">{{ g }}.º</option>
        </select>
      </div>
      <div class="flex flex-col gap-1">
        <label for="f-diff" class="text-sm font-bold">Dificultad</label>
        <select id="f-diff" v-model="filters.difficulty" :class="selectClass">
          <option value="">Cualquiera</option>
          <option v-for="d in 5" :key="d" :value="String(d)">{{ d }} de 5</option>
        </select>
      </div>
      <div class="flex flex-col gap-1">
        <label for="f-dur" class="text-sm font-bold">Duración máxima</label>
        <select id="f-dur" v-model="filters.maxMinutes" :class="selectClass">
          <option value="">Cualquiera</option>
          <option value="60">Hasta 1 hora</option>
          <option value="120">Hasta 2 horas</option>
          <option value="240">Hasta 4 horas</option>
        </select>
      </div>
    </form>

    <p class="text-sm text-muted" aria-live="polite">
      <template v-if="status === 'pending'">Cargando cursos…</template>
      <template v-else>{{ courses.length }} {{ courses.length === 1 ? 'curso encontrado' : 'cursos encontrados' }}</template>
      <button v-if="hasFilters" type="button" class="ml-3 underline hover:text-text" @click="clearFilters">Quitar filtros</button>
    </p>

    <UiAlert v-if="error" tone="error">
      No pudimos cargar los cursos. <button class="underline" @click="() => refresh()">Reintentar</button>
    </UiAlert>

    <ul v-else-if="courses.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="c in courses" :key="c.slug"><CursosCourseCard :course="c" /></li>
    </ul>

    <section v-else-if="status !== 'pending'" class="pixel-frame flex flex-col items-center gap-4 p-8 text-center">
      <PixelPixiMascot :size="80" />
      <h2 class="text-xl font-bold">No encontramos cursos con esos filtros</h2>
      <p class="max-w-md text-muted">Estamos creando más cursos para todas las áreas y grados. Prueba con otros filtros.</p>
      <button type="button" class="btn btn-secondary" @click="clearFilters">Ver todos los cursos</button>
    </section>
  </div>
</template>
