<script setup lang="ts">
/** Foro de preguntas del curso: lista de preguntas y formulario para preguntar. */
definePageMeta({ middleware: 'auth' })

type Thread = { id: string; title: string; body: string; resolved: boolean; replies: number; status: string; created_at: string; last_activity_at: string; alias: string | null; avatar: string | null; mine: boolean; reports?: number }
type Forum = { course: { slug: string; title: string }; canModerate: boolean; isStaff: boolean; page: number; hasMore: boolean; threads: Thread[] }

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const filter = ref<'all' | 'open' | 'mine'>('all')
const page = ref(1)
const { data, error, refresh } = await useFetch<Forum>(() => `/api/forum/${slug.value}`, { query: { filter, page } })
useSeoMeta({ title: () => `Foro · ${data.value?.course.title ?? 'Curso'}`, robots: 'noindex' })
watch(filter, () => (page.value = 1))

const title = ref('')
const body = ref('')
const sending = ref(false)
const formError = ref('')
const showForm = ref(false)
async function ask() {
  formError.value = ''
  const check = moderateText(`${title.value} ${body.value}`)
  if (!check.ok) return (formError.value = check.message)
  sending.value = true
  try {
    const r = await $fetch<{ id: string }>(`/api/forum/${slug.value}`, { method: 'POST', body: { title: title.value, body: body.value } })
    await navigateTo(`/cursos/${slug.value}/foro/${r.id}`)
  } catch (e) {
    formError.value = apiError(e).message
  } finally {
    sending.value = false
  }
}
const ago = (d: string) => {
  const min = Math.round((Date.now() - new Date(d).getTime()) / 60000)
  if (min < 1) return 'hace un momento'
  if (min < 60) return `hace ${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `hace ${h} h`
  return new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
}
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <UiAlert v-if="error" tone="error">{{ apiError(error).message }}</UiAlert>
    <template v-else-if="data">
      <nav aria-label="Ruta de navegación" class="text-sm text-muted">
        <NuxtLink to="/cursos" class="underline hover:text-text">Cursos</NuxtLink> ›
        <NuxtLink :to="`/cursos/${slug}`" class="underline hover:text-text">{{ data.course.title }}</NuxtLink> › Foro
      </nav>
      <header class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="pixel-title text-xl">Foro de preguntas</h1>
          <p class="mt-2 text-muted">Pregunta tus dudas sobre «{{ data.course.title }}» y ayuda a otros. Los docentes también responden.</p>
        </div>
        <button v-if="!showForm" type="button" class="btn btn-primary" @click="showForm = true">✋ Hacer una pregunta</button>
      </header>

      <form v-if="showForm" class="pixel-frame flex flex-col gap-3 p-5" @submit.prevent="ask">
        <h2 class="font-bold">Tu pregunta</h2>
        <label class="flex flex-col gap-1">
          <span class="text-sm text-muted">Título (resume tu duda)</span>
          <input v-model="title" maxlength="140" required minlength="8" class="rounded border-2 border-border bg-surface p-3" placeholder="Ej.: ¿Cómo ubico 5/4 en la recta numérica?">
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm text-muted">Explica tu duda ({{ body.length }}/3000)</span>
          <textarea v-model="body" rows="5" maxlength="3000" required minlength="15" class="rounded border-2 border-border bg-surface p-3" placeholder="Cuenta qué lección estabas viendo y qué no entiendes." />
        </label>
        <p class="text-xs text-muted">🛡 Sé respetuoso. Por tu seguridad no escribas tu nombre completo, teléfono, correo, dirección ni redes sociales.</p>
        <UiAlert v-if="formError" tone="error">{{ formError }}</UiAlert>
        <div class="flex flex-wrap gap-3">
          <button class="btn btn-primary" :disabled="sending">{{ sending ? 'Publicando…' : 'Publicar pregunta' }}</button>
          <button type="button" class="btn btn-secondary" @click="showForm = false">Cancelar</button>
        </div>
      </form>

      <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar preguntas">
        <button v-for="f in ([['all', 'Todas'], ['open', 'Sin resolver'], ['mine', 'Mis preguntas']] as const)" :key="f[0]" type="button" role="tab" :aria-selected="filter === f[0]" class="btn" :class="filter === f[0] ? 'btn-primary' : 'btn-secondary'" @click="filter = f[0]">
          {{ f[1] }}
        </button>
      </div>

      <p v-if="!data.threads.length" class="pixel-frame p-6 text-muted">Aún no hay preguntas aquí. ¡Sé la primera persona en preguntar!</p>
      <ul v-else class="flex flex-col gap-3">
        <li v-for="t in data.threads" :key="t.id">
          <NuxtLink :to="`/cursos/${slug}/foro/${t.id}`" class="pixel-frame flex gap-3 p-4 hover:border-accent" :class="t.status === 'hidden' && 'opacity-60'">
            <PixelAvatar :code="t.avatar" :size="36" />
            <div class="min-w-0 flex-1">
              <p class="flex flex-wrap items-center gap-2 font-bold">
                <span v-if="t.resolved" class="rounded bg-accent/20 px-2 text-xs text-accent">✓ Resuelta</span>
                <span v-if="t.status === 'hidden'" class="rounded bg-danger/20 px-2 text-xs text-danger">Oculta</span>
                <span v-if="t.reports" class="rounded bg-warning/20 px-2 text-xs text-warning">{{ t.reports }} reporte(s)</span>
                {{ t.title }}
              </p>
              <p class="truncate text-sm text-muted">{{ t.body }}</p>
              <p class="mt-1 text-xs text-muted">{{ t.alias ?? 'Estudiante' }}{{ t.mine ? ' (tú)' : '' }} · {{ ago(t.last_activity_at) }} · 💬 {{ t.replies }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
      <div v-if="data.page > 1 || data.hasMore" class="flex gap-3">
        <button v-if="data.page > 1" type="button" class="btn btn-secondary" @click="page--">← Anteriores</button>
        <button v-if="data.hasMore" type="button" class="btn btn-secondary" @click="page++">Más preguntas →</button>
      </div>
    </template>
  </div>
</template>
