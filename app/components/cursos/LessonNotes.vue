<script setup lang="ts">
/**
 * Cuaderno de apuntes de una lección: nota personal que se guarda sola y frases resaltadas del texto.
 * Las frases se marcan en la lección con la API de resaltado de CSS (sin modificar el contenido).
 */
const props = defineProps<{ courseSlug: string; lessonKey: string; target: () => HTMLElement | undefined }>()

const url = computed(() => `/api/notes/${props.courseSlug}/${props.lessonKey}`)
const body = ref('')
const highlights = ref<string[]>([])
const status = ref<'idle' | 'saving' | 'saved' | 'error'>('idle')
const error = ref('')
const loaded = ref(false)
const open = ref(false)

async function load() {
  loaded.value = false
  try {
    const n = await $fetch<{ body: string; highlights: string[] }>(url.value)
    body.value = n.body
    highlights.value = n.highlights
    open.value = !!(n.body || n.highlights.length)
  } catch {
    body.value = ''
    highlights.value = []
  }
  loaded.value = true
  await nextTick()
  paint()
}
watch(url, load)
onMounted(load)

let timer: ReturnType<typeof setTimeout> | undefined
function scheduleSave() {
  if (!loaded.value) return
  status.value = 'saving'
  clearTimeout(timer)
  timer = setTimeout(save, 900)
}
async function save() {
  try {
    await $fetch(url.value, { method: 'PUT', body: { body: body.value, highlights: highlights.value } })
    status.value = 'saved'
    error.value = ''
  } catch (e) {
    status.value = 'error'
    error.value = apiError(e).message
  }
}
watch(body, scheduleSave)
onBeforeUnmount(() => {
  if (status.value === 'saving') {
    clearTimeout(timer)
    save()
  }
  clearPaint()
})

function addSelection() {
  error.value = ''
  const sel = window.getSelection()
  const text = sel?.toString().replace(/\s+/g, ' ').trim() ?? ''
  const root = props.target()
  if (!text || !root || !sel?.anchorNode || !root.contains(sel.anchorNode)) {
    error.value = 'Primero selecciona con el ratón o el dedo una frase del texto de la lección.'
    return
  }
  if (text.length > 300) {
    error.value = 'La frase es muy larga: selecciona como máximo 300 caracteres.'
    return
  }
  if (!highlights.value.includes(text)) highlights.value = [...highlights.value, text]
  sel.removeAllRanges()
  open.value = true
  paint()
  scheduleSave()
}
function removeHighlight(h: string) {
  highlights.value = highlights.value.filter((x) => x !== h)
  paint()
  scheduleSave()
}

// Marca las frases en el texto de la lección (sin tocar el HTML), si el navegador lo permite.
const HL = 'apuntes'
function clearPaint() {
  ;(globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights?.delete(HL)
}
function paint() {
  const reg = (globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights
  const HighlightCtor = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight
  const root = props.target()
  if (!reg || !HighlightCtor || !root) return
  const ranges: Range[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  for (const h of highlights.value) {
    for (const n of nodes) {
      const i = n.data.indexOf(h)
      if (i >= 0) {
        const r = document.createRange()
        r.setStart(n, i)
        r.setEnd(n, i + h.length)
        ranges.push(r)
      }
    }
  }
  reg.set(HL, new HighlightCtor(...ranges))
}
</script>

<template>
  <details class="pixel-frame p-5" :open="open" @toggle="open = ($event.target as HTMLDetailsElement).open">
    <summary class="cursor-pointer font-bold">📝 Mis apuntes de esta lección</summary>
    <div class="mt-4 flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="btn btn-secondary" @mousedown.prevent @click="addSelection">🖍 Resaltar la frase seleccionada</button>
        <NuxtLink to="/apuntes" class="text-sm underline">Ver todo mi cuaderno</NuxtLink>
      </div>
      <ul v-if="highlights.length" class="flex flex-col gap-2" aria-label="Frases resaltadas">
        <li v-for="h in highlights" :key="h" class="flex items-start gap-2 rounded border-2 border-warning/60 bg-warning/10 p-2 text-sm">
          <span class="flex-1">«{{ h }}»</span>
          <button type="button" class="text-muted hover:text-text" :aria-label="`Quitar el resaltado: ${h}`" @click="removeHighlight(h)">✕</button>
        </li>
      </ul>
      <label class="flex flex-col gap-1">
        <span class="text-sm text-muted">Escribe lo que quieras recordar (se guarda solo)</span>
        <textarea v-model="body" rows="5" maxlength="5000" class="rounded border-2 border-border bg-surface p-3" placeholder="Ej.: El denominador dice en cuántas partes iguales se divide el todo." />
      </label>
      <p class="text-xs text-muted" aria-live="polite">
        <template v-if="status === 'saving'">Guardando…</template>
        <template v-else-if="status === 'saved'">✓ Guardado</template>
        <template v-else>{{ body.length }}/5000</template>
      </p>
      <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
    </div>
  </details>
</template>

<style>
::highlight(apuntes) {
  background-color: rgb(250 204 21 / 0.45);
  color: inherit;
}
</style>
