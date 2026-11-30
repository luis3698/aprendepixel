<script setup lang="ts">
/** Cuaderno de apuntes: todas las notas y frases resaltadas de la persona, agrupadas por curso. */
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Mi cuaderno de apuntes', robots: 'noindex' })

type Note = { course_slug: string; course_title: string; area: string; lesson_key: string; lesson_title: string; body: string; highlights: string[]; updated_at: string }
const { data, pending, error } = await useFetch<{ notes: Note[] }>('/api/notes')
const printNotes = () => window.print()

const q = ref('')
const groups = computed(() => {
  const term = q.value.trim().toLowerCase()
  const notes = (data.value?.notes ?? []).filter((n) => !term || `${n.course_title} ${n.lesson_title} ${n.body} ${n.highlights.join(' ')}`.toLowerCase().includes(term))
  const map = new Map<string, { slug: string; title: string; area: string; notes: Note[] }>()
  for (const n of notes) {
    if (!map.has(n.course_slug)) map.set(n.course_slug, { slug: n.course_slug, title: n.course_title, area: n.area, notes: [] })
    map.get(n.course_slug)!.notes.push(n)
  }
  return [...map.values()]
})
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="pixel-title text-xl">Mi cuaderno</h1>
        <p class="mt-2 text-muted">Tus apuntes y frases resaltadas de todas las lecciones. Para agregar más, abre una lección y usa «Mis apuntes».</p>
      </div>
      <button v-if="data?.notes.length" type="button" class="btn btn-secondary no-print" @click="printNotes">🖨 Imprimir</button>
    </header>

    <label v-if="data?.notes.length" class="no-print flex flex-col gap-1">
      <span class="text-sm text-muted">Buscar en mis apuntes</span>
      <input v-model="q" type="search" class="rounded border-2 border-border bg-surface p-3" placeholder="Palabra, curso o lección…">
    </label>

    <UiAlert v-if="error" tone="error">No pudimos cargar tu cuaderno: {{ apiError(error).message }}</UiAlert>
    <p v-else-if="pending" class="text-muted">Cargando…</p>
    <section v-else-if="!data?.notes.length" class="pixel-frame flex flex-col items-start gap-3 p-6">
      <p class="font-bold">Tu cuaderno está vacío.</p>
      <p class="text-muted">En cada lección encontrarás «📝 Mis apuntes»: escribe lo que quieras recordar o selecciona una frase del texto y pulsa «Resaltar».</p>
      <NuxtLink to="/cursos" class="btn btn-primary">Ir a los cursos</NuxtLink>
    </section>
    <p v-else-if="!groups.length" class="text-muted">No hay apuntes con «{{ q }}».</p>

    <section v-for="g in groups" :key="g.slug" class="flex flex-col gap-3" :aria-label="g.title">
      <h2 class="text-lg font-bold">{{ g.title }} <span class="text-sm font-normal text-muted">· {{ g.area }}</span></h2>
      <article v-for="n in g.notes" :key="n.lesson_key" class="pixel-frame flex flex-col gap-3 p-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <NuxtLink :to="`/cursos/${n.course_slug}/leccion/${n.lesson_key}`" class="font-bold underline">{{ n.lesson_title }}</NuxtLink>
          <span class="text-xs text-muted">{{ fmt(n.updated_at) }}</span>
        </div>
        <ul v-if="n.highlights.length" class="flex flex-col gap-1">
          <li v-for="h in n.highlights" :key="h" class="rounded bg-warning/10 px-2 py-1 text-sm">🖍 «{{ h }}»</li>
        </ul>
        <p v-if="n.body" class="whitespace-pre-wrap">{{ n.body }}</p>
      </article>
    </section>
  </div>
</template>
