<script setup lang="ts">
/** Revisión y publicación de un curso (flujo borrador → revisión → publicado, con historial). */
const props = defineProps<{ slug: string }>()
type Action = { action: CourseAction; label: string; needsNote: boolean; needsChecks: boolean; hides: boolean; blocker: string | null }
type Detail = {
  course: { status: CourseStatus }
  checks: CourseCheck[]
  actions: Action[]
  history: { action: string; from: CourseStatus | null; to: CourseStatus; note: string | null; at: string; actor: string }[]
}
const { data, refresh } = await useFetch<Detail>(() => `/api/editor/courses/${props.slug}`)
defineExpose({ refresh })
const note = ref('')
const message = ref<{ ok: boolean; text: string } | null>(null)
const ok = computed(() => checksPass(data.value?.checks ?? []))
function reason(a: Action) {
  if (a.blocker) return a.blocker
  if (a.needsChecks && !ok.value) return 'Primero corrige los errores de las revisiones.'
  if (a.needsNote && note.value.trim().length < 5) return 'Escribe el motivo.'
  return null
}
async function run(a: Action) {
  if (reason(a)) return
  if (a.hides && !window.confirm(`«${a.label}»: estudiantes y docentes dejarán de verlo. ¿Continuar?`)) return
  message.value = null
  try {
    await $fetch(`/api/editor/courses/${props.slug}/status`, { method: 'POST', body: { action: a.action, note: note.value } })
    note.value = ''
    message.value = { ok: true, text: 'Estado actualizado.' }
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Bogota' })
const ACTION_LABELS: Record<string, string> = { import: 'Importación', edit: 'Edición', ...Object.fromEntries(Object.entries(COURSE_TRANSITIONS).map(([k, t]) => [k, t.label])) }
</script>

<template>
  <div v-if="data" class="adm-field" style="gap: 10px">
    <p>Estado: <span class="adm-badge" :class="data.course.status === 'published' ? 'ok' : 'warn'">{{ COURSE_STATUS_LABELS[data.course.status] }}</span></p>
    <ul v-if="data.checks.length" style="font-size: 0.9rem">
      <li v-for="(c, i) in data.checks" :key="i" :style="{ color: c.level === 'error' ? '#b91c1c' : '#92400e' }">{{ c.level === 'error' ? '✘' : '⚠' }} {{ c.message }}</li>
    </ul>
    <p v-else class="adm-badge ok" style="align-self: flex-start">Revisiones automáticas sin problemas</p>
    <textarea v-if="data.actions.some((a) => a.needsNote)" v-model="note" rows="2" placeholder="Motivo (obligatorio para pedir cambios, despublicar o archivar)" aria-label="Motivo" />
    <div class="adm-row">
      <span v-for="a in data.actions" :key="a.action" :title="reason(a) ?? undefined">
        <button type="button" class="adm-btn" :class="a.action === 'approve' || a.action === 'submit' ? '' : 'adm-btn-ghost'" :disabled="!!reason(a)" @click="run(a)">{{ a.label }}</button>
      </span>
    </div>
    <p v-for="a in data.actions.filter((x) => reason(x))" :key="`r-${a.action}`" class="adm-muted">{{ a.label }}: {{ reason(a) }}</p>
    <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'">{{ message.text }}</p>
    <details>
      <summary style="cursor: pointer">Historial ({{ data.history.length }})</summary>
      <ul style="font-size: 0.85rem; margin-top: 6px; display: flex; flex-direction: column; gap: 4px">
        <li v-for="(h, i) in data.history" :key="i">
          <strong>{{ ACTION_LABELS[h.action] ?? h.action }}</strong>
          <template v-if="h.from !== h.to"> · {{ h.from ? COURSE_STATUS_LABELS[h.from] : 'Nuevo' }} → {{ COURSE_STATUS_LABELS[h.to] }}</template>
          <span class="adm-muted"> · {{ h.actor }} · {{ fmt(h.at) }}</span>
          <div v-if="h.note" class="adm-muted">“{{ h.note }}”</div>
        </li>
      </ul>
    </details>
  </div>
</template>
