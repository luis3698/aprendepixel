<script setup lang="ts">
definePageMeta({ middleware: ['auth', 'role'], role: 'editor' })
useSeoMeta({ title: 'Reportes de preguntas' })

type Status = 'open' | 'resolved' | 'dismissed'
type Report = { id: number; reason: string; comment: string | null; status: Status; resolutionNote: string | null; createdAt: string; resolvedAt: string | null; reporterAlias: string }
type Item = { question: { id: string; key: string; type: string; stemHtml: string; explanationHtml: string; answer: string[] }; reports: Report[] }

const status = ref<Status>('open')
const { data, refresh, error } = await useFetch<{ openTotal: number; items: Item[] }>('/api/editor/reports', { query: { status } })
const notes = reactive<Record<string, string>>({})
const message = ref<{ tone: 'success' | 'error'; text: string } | null>(null)

const REASONS: Record<string, string> = {
  wrong_answer: 'Respuesta correcta equivocada',
  unclear: 'No se entiende',
  typo: 'Error de escritura',
  inappropriate: 'Contenido inapropiado',
  other: 'Otro',
}
const TABS: { value: Status; label: string }[] = [
  { value: 'open', label: 'Pendientes' },
  { value: 'resolved', label: 'Resueltos' },
  { value: 'dismissed', label: 'Descartados' },
]
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' })

/** Cambia el estado de todos los reportes abiertos de una pregunta (o de uno solo). */
async function setStatus(item: Item, next: Status, only?: Report) {
  message.value = null
  const targets = only ? [only] : item.reports.filter((r) => r.status === status.value)
  try {
    for (const r of targets) {
      await $fetch(`/api/editor/reports/${r.id}`, { method: 'PATCH', body: { status: next, note: notes[item.question.id] ?? '' } })
    }
    message.value = { tone: 'success', text: next === 'open' ? 'Reporte reabierto.' : next === 'resolved' ? 'Marcado como resuelto.' : 'Reporte descartado.' }
    await refresh()
  } catch (e) {
    message.value = { tone: 'error', text: apiError(e).message }
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6">
    <EditorNav />
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-base">Reportes de preguntas</h1>
      <p class="text-muted">
        Errores que reportan estudiantes y docentes. Corrige la pregunta en el archivo de contenido (columna <em>Clave</em>),
        vuelve a importar el contenido y marca el reporte como resuelto.
      </p>
    </header>

    <div class="flex flex-wrap gap-2" role="tablist" aria-label="Estado de los reportes">
      <button
        v-for="t in TABS"
        :key="t.value"
        type="button"
        role="tab"
        class="btn"
        :class="status === t.value ? 'btn-primary' : 'btn-secondary'"
        :aria-selected="status === t.value"
        @click="status = t.value"
      >
        {{ t.label }}<template v-if="t.value === 'open' && data?.openTotal"> ({{ data.openTotal }})</template>
      </button>
    </div>

    <UiAlert v-if="message" :tone="message.tone">{{ message.text }}</UiAlert>
    <UiAlert v-if="error" tone="error">No pudimos cargar los reportes. {{ apiError(error).message }}</UiAlert>

    <p v-else-if="!data?.items.length" class="pixel-frame p-6 text-center text-muted">
      {{ status === 'open' ? '¡Todo al día! No hay reportes pendientes.' : 'No hay reportes en esta lista.' }}
    </p>

    <article v-for="item in data?.items" :key="item.question.id" class="pixel-frame flex flex-col gap-4 p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>Clave: <code class="text-text">{{ item.question.key }}</code> · Tipo: {{ item.question.type }}</span>
        <span class="font-bold text-warning">{{ item.reports.length }} {{ item.reports.length === 1 ? 'reporte' : 'reportes' }}</span>
      </div>
      <div class="prose-pixel !max-w-none" v-html="item.question.stemHtml" />
      <div class="rounded border-2 border-border p-3 text-sm">
        <p class="font-bold">Respuesta registrada</p>
        <ul class="mt-1 list-none">
          <li v-for="(a, i) in item.question.answer" :key="i">{{ a }}</li>
        </ul>
        <div class="prose-pixel mt-2 !max-w-none text-muted" v-html="item.question.explanationHtml" />
      </div>

      <ul class="flex flex-col gap-2">
        <li v-for="r in item.reports" :key="r.id" class="rounded border-2 border-dashed border-border p-3 text-sm">
          <p><strong>{{ REASONS[r.reason] ?? r.reason }}</strong> · <span class="text-muted">{{ r.reporterAlias }} · {{ fmt(r.createdAt) }}</span></p>
          <p v-if="r.comment" class="mt-1 whitespace-pre-line">“{{ r.comment }}”</p>
          <p v-if="r.resolutionNote" class="mt-1 text-muted">Nota del editor: {{ r.resolutionNote }}</p>
          <button v-if="status !== 'open'" type="button" class="mt-2 text-muted underline hover:text-text" @click="setStatus(item, 'open', r)">Reabrir</button>
        </li>
      </ul>

      <form v-if="status === 'open'" class="flex flex-col gap-3" @submit.prevent>
        <label class="flex flex-col gap-1 text-sm">
          <span>Nota de resolución (opcional)</span>
          <input v-model="notes[item.question.id]" maxlength="500" class="rounded border-2 border-border bg-bg p-2 text-text">
        </label>
        <div class="flex flex-wrap gap-3">
          <button type="button" class="btn btn-primary" @click="setStatus(item, 'resolved')">Marcar como resuelto</button>
          <button type="button" class="btn btn-secondary" @click="setStatus(item, 'dismissed')">Descartar</button>
        </div>
      </form>
    </article>
  </div>
</template>
