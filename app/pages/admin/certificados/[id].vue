<script setup lang="ts">
/**
 * Editor visual de un certificado: lienzo A4 horizontal donde se agregan, mueven y ajustan textos, imágenes
 * (firmas y logos subidos) y formas. Incluye datos automáticos ({{nombre}}, {{curso}}…), deshacer y asignación a cursos.
 */
definePageMeta({ layout: 'admin', middleware: 'admin' })

type Asset = { id: string; name: string; kind: 'signature' | 'logo' | 'image'; width: number; height: number; size: number }
type CourseRow = { slug: string; title: string; status: string; area: string; template_id: string | null; template_name: string | null }
type Detail = { id: string; name: string; design: CertDesign; updatedAt: string; courses: CourseRow[] }

const route = useRoute()
const id = String(route.params.id)
const { data, error, refresh } = await useFetch<Detail>(`/api/admin/certificates/templates/${id}`)
const { data: lib, refresh: refreshLib } = await useFetch<{ assets: Asset[] }>('/api/admin/certificates/assets')
useSeoMeta({ title: () => `${data.value?.name ?? 'Plantilla'} · Certificados`, robots: 'noindex' })

const name = ref(data.value?.name ?? '')
const design = ref<CertDesign>(structuredClone(toRaw(data.value?.design)) ?? defaultCertDesign())
const selectedId = ref<string | null>(null)
const selected = computed(() => design.value.elements.find((e) => e.id === selectedId.value) ?? null)
const preview = ref(true)
const scale = ref(1)
const saving = ref(false)
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
const dirty = ref(false)

// ── Deshacer / rehacer ─────────────────────────────────────────
const past: string[] = []
const future: string[] = []
let lastSnap = JSON.stringify(design.value)
let snapTimer: ReturnType<typeof setTimeout> | undefined
watch(
  design,
  () => {
    dirty.value = true
    clearTimeout(snapTimer)
    snapTimer = setTimeout(() => {
      const now = JSON.stringify(design.value)
      if (now === lastSnap) return
      past.push(lastSnap)
      if (past.length > 60) past.shift()
      future.length = 0
      lastSnap = now
    }, 350)
  },
  { deep: true },
)
watch(name, () => (dirty.value = true))
function restore(json: string) {
  lastSnap = json
  design.value = JSON.parse(json)
  if (selectedId.value && !design.value.elements.some((e) => e.id === selectedId.value)) selectedId.value = null
}
function undo() {
  const prev = past.pop()
  if (!prev) return
  future.push(JSON.stringify(design.value))
  restore(prev)
}
function redo() {
  const next = future.pop()
  if (!next) return
  past.push(JSON.stringify(design.value))
  restore(next)
}

// ── Agregar y quitar elementos ─────────────────────────────────
const base = (w: number, h: number) => ({ id: newElementId(), x: Math.round((CERT_W - w) / 2), y: Math.round((CERT_H - h) / 2), w, h, rotation: 0, opacity: 1 })
function add(el: CertElement) {
  design.value.elements.push(el)
  selectedId.value = el.id
}
function addText(text = 'Texto nuevo') {
  add({ ...base(500, 60), type: 'text', text, font: 'atkinson', size: 32, bold: false, italic: false, color: '#1f2937', align: 'center', uppercase: false, letterSpacing: 0 })
}
function addShape(shape: 'rect' | 'ellipse' | 'line') {
  if (shape === 'line') add({ ...base(400, 10), type: 'shape', shape, fill: null, stroke: '#374151', strokeWidth: 2, radius: 0 })
  else add({ ...base(240, 160), type: 'shape', shape, fill: '#fef3c7', stroke: '#ca8a04', strokeWidth: 3, radius: 0 })
}
function addImage(a: Asset) {
  const maxW = a.kind === 'logo' ? 180 : a.kind === 'signature' ? 260 : 400
  const w = Math.min(maxW, a.width)
  const h = Math.max(8, Math.round((w * a.height) / a.width))
  add({ ...base(w, h), type: 'image', assetId: a.id, fit: 'contain' })
}
function removeSelected() {
  if (!selectedId.value) return
  design.value.elements = design.value.elements.filter((e) => e.id !== selectedId.value)
  selectedId.value = null
}
function duplicateSelected() {
  if (!selected.value) return
  const copy = { ...structuredClone(toRaw(selected.value)), id: newElementId(), x: selected.value.x + 20, y: selected.value.y + 20 }
  add(copy)
}
function moveLayer(dir: -1 | 1 | 'top' | 'bottom') {
  const els = design.value.elements
  const i = els.findIndex((e) => e.id === selectedId.value)
  if (i < 0) return
  const [el] = els.splice(i, 1)
  const to = dir === 'top' ? els.length : dir === 'bottom' ? 0 : Math.max(0, Math.min(els.length, i + dir))
  els.splice(to, 0, el!)
}
function center(axis: 'x' | 'y') {
  if (!selected.value) return
  if (axis === 'x') selected.value.x = Math.round((CERT_W - selected.value.w) / 2)
  else selected.value.y = Math.round((CERT_H - selected.value.h) / 2)
}

// ── Mover y cambiar tamaño con el ratón o el dedo ──────────────
let drag: { id: string; mode: 'move' | 'resize'; sx: number; sy: number; x: number; y: number; w: number; h: number; ratio: number } | null = null
function onDragStart(elId: string, e: PointerEvent, mode: 'move' | 'resize') {
  const el = design.value.elements.find((x) => x.id === elId)
  if (!el) return
  drag = { id: elId, mode, sx: e.clientX, sy: e.clientY, x: el.x, y: el.y, w: el.w, h: el.h, ratio: el.w / el.h }
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', onDragEnd, { once: true })
}
function onDragMove(e: PointerEvent) {
  if (!drag) return
  const el = design.value.elements.find((x) => x.id === drag!.id)
  if (!el) return
  const dx = (e.clientX - drag.sx) / scale.value
  const dy = (e.clientY - drag.sy) / scale.value
  if (drag.mode === 'move') {
    el.x = Math.round(drag.x + dx)
    el.y = Math.round(drag.y + dy)
  } else {
    el.w = Math.max(8, Math.round(drag.w + dx))
    // Las imágenes conservan su proporción (con Mayús se puede deformar).
    el.h = el.type === 'image' && !e.shiftKey ? Math.max(8, Math.round(el.w / drag.ratio)) : Math.max(4, Math.round(drag.h + dy))
  }
}
function onDragEnd() {
  drag = null
  window.removeEventListener('pointermove', onDragMove)
}

// Atajos: flechas mueven, Supr borra, Ctrl+Z / Ctrl+Y deshacen y rehacen, Ctrl+D duplica.
function onKey(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  const mod = e.ctrlKey || e.metaKey
  if (mod && e.key.toLowerCase() === 'z') return e.preventDefault(), e.shiftKey ? redo() : undo()
  if (mod && e.key.toLowerCase() === 'y') return e.preventDefault(), redo()
  if (!selected.value) return
  if (mod && e.key.toLowerCase() === 'd') return e.preventDefault(), duplicateSelected()
  const step = e.shiftKey ? 10 : 1
  const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
  if (moves[e.key]) {
    e.preventDefault()
    selected.value.x += moves[e.key]![0]
    selected.value.y += moves[e.key]![1]
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault()
    removeSelected()
  } else if (e.key === 'Escape') selectedId.value = null
}
const beforeUnload = (e: BeforeUnloadEvent) => {
  if (dirty.value) e.preventDefault()
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('beforeunload', beforeUnload)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('beforeunload', beforeUnload)
  onDragEnd()
})
onBeforeRouteLeave(() => (dirty.value ? confirm('Tienes cambios sin guardar. ¿Salir de todos modos?') : true))

// ── Guardar ────────────────────────────────────────────────────
async function save() {
  msg.value = null
  saving.value = true
  try {
    await $fetch(`/api/admin/certificates/templates/${id}`, { method: 'PUT', body: { name: name.value.trim(), design: design.value } })
    dirty.value = false
    msg.value = { tone: 'ok', text: 'Plantilla guardada.' }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    saving.value = false
  }
}

// ── Biblioteca de imágenes ─────────────────────────────────────
const KINDS = { signature: 'Firma', logo: 'Logo', image: 'Imagen o fondo' } as const
const upKind = ref<keyof typeof KINDS>('signature')
const upName = ref('')
const uploading = ref(false)
const fileInput = ref<HTMLInputElement>()
async function upload() {
  const file = fileInput.value?.files?.[0]
  if (!file) return
  msg.value = null
  uploading.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('kind', upKind.value)
    fd.append('name', upName.value.trim())
    const a = await $fetch<Asset>('/api/admin/certificates/assets', { method: 'POST', body: fd })
    await refreshLib()
    upName.value = ''
    if (fileInput.value) fileInput.value.value = ''
    if (a.kind !== 'image') addImage({ ...a, size: file.size })
    msg.value = { tone: 'ok', text: `Imagen «${a.name}» subida${a.kind !== 'image' ? ' y agregada al certificado' : ''}.` }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    uploading.value = false
  }
}
async function deleteAsset(a: Asset) {
  if (design.value.elements.some((e) => e.type === 'image' && e.assetId === a.id) || design.value.backgroundAssetId === a.id) {
    msg.value = { tone: 'error', text: 'Esta imagen está en el certificado. Quítala del lienzo (y guarda) antes de borrarla.' }
    return
  }
  if (!confirm(`¿Borrar la imagen «${a.name}» de la biblioteca?`)) return
  try {
    await $fetch(`/api/admin/certificates/assets/${a.id}`, { method: 'DELETE' })
    await refreshLib()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}

// ── Cursos que usan la plantilla ───────────────────────────────
const courseFilter = ref('')
const chosen = ref(new Set((data.value?.courses ?? []).filter((c) => c.template_id === id).map((c) => c.slug)))
const visibleCourses = computed(() => {
  const q = courseFilter.value.trim().toLowerCase()
  return (data.value?.courses ?? []).filter((c) => !q || `${c.title} ${c.area}`.toLowerCase().includes(q))
})
function toggleCourse(slug: string) {
  const s = new Set(chosen.value)
  if (s.has(slug)) s.delete(slug)
  else s.add(slug)
  chosen.value = s
}
const savingCourses = ref(false)
async function saveCourses() {
  msg.value = null
  savingCourses.value = true
  try {
    const r = await $fetch<{ courses: number }>(`/api/admin/certificates/templates/${id}/courses`, { method: 'PUT', body: { courseSlugs: [...chosen.value] } })
    await refresh()
    msg.value = { tone: 'ok', text: `Listo: ${r.courses} curso(s) usan esta plantilla. Sus certificados (también los ya emitidos) se ven con este diseño.` }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    savingCourses.value = false
  }
}

const sampleOrRaw = computed<Partial<CertData>>(() => (preview.value ? SAMPLE_CERT_DATA : {}))
function insertPlaceholder(key: string) {
  if (selected.value?.type !== 'text') return
  selected.value.text = `${selected.value.text}{{${key}}}`
}
/** Texto del botón de cada dato automático, p. ej. «{{nombre}}». */
const chipLabel = (k: string) => `{${'{'}${k}}${'}'}`
const num = (v: string | number, min: number, max: number) => Math.min(max, Math.max(min, Number(v) || 0))
</script>

<template>
  <div class="adm-field" style="gap: 16px">
    <p v-if="error" class="adm-alert error">No encontramos esta plantilla. <NuxtLink to="/admin/certificados">Volver a la lista</NuxtLink></p>
    <template v-else-if="data">
      <div class="adm-row" style="justify-content: space-between; align-items: flex-end">
        <div class="adm-field" style="flex: 1; min-width: 240px">
          <NuxtLink to="/admin/certificados" class="adm-muted">← Certificados</NuxtLink>
          <label for="t-name" class="sr-only">Nombre de la plantilla</label>
          <input id="t-name" v-model="name" class="ed-name" maxlength="120">
        </div>
        <div class="adm-row">
          <button type="button" class="adm-btn adm-btn-ghost" :disabled="!past.length" title="Deshacer (Ctrl+Z)" @click="undo">↶ Deshacer</button>
          <button type="button" class="adm-btn adm-btn-ghost" :disabled="!future.length" title="Rehacer (Ctrl+Y)" @click="redo">↷ Rehacer</button>
          <label class="adm-row ed-check"><input v-model="preview" type="checkbox"> Ver con datos de ejemplo</label>
          <button type="button" class="adm-btn" :disabled="saving || name.trim().length < 3" @click="save">{{ saving ? 'Guardando…' : dirty ? 'Guardar cambios' : 'Guardado ✓' }}</button>
        </div>
      </div>
      <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'" role="status">{{ msg.text }}</p>

      <div class="ed-layout">
        <!-- Herramientas -->
        <aside class="adm-card ed-tools" aria-label="Agregar elementos">
          <h2 class="ed-h">Agregar</h2>
          <button type="button" class="adm-btn adm-btn-ghost" @click="addText()">T  Texto</button>
          <button type="button" class="adm-btn adm-btn-ghost" @click="addText('{{nombre}}')">👤 Nombre</button>
          <button type="button" class="adm-btn adm-btn-ghost" @click="addShape('rect')">▭ Rectángulo</button>
          <button type="button" class="adm-btn adm-btn-ghost" @click="addShape('ellipse')">◯ Círculo</button>
          <button type="button" class="adm-btn adm-btn-ghost" @click="addShape('line')">― Línea</button>
          <h2 class="ed-h">Fondo</h2>
          <label class="adm-row ed-check">Color <input v-model="design.background" type="color"></label>
          <button v-if="design.backgroundAssetId" type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="design.backgroundAssetId = null">Quitar imagen de fondo</button>
          <p class="adm-muted ed-tip">Atajos: flechas para mover (Mayús = 10 px), Supr para borrar, Ctrl+D para duplicar, Ctrl+Z para deshacer.</p>
        </aside>

        <!-- Lienzo -->
        <section class="ed-stage" aria-label="Lienzo del certificado">
          <CertificateCanvas
            :design="design"
            :data="sampleOrRaw"
            interactive
            :selected-id="selectedId"
            @select="selectedId = $event"
            @drag-start="onDragStart"
            @scale="scale = $event"
          />
          <p class="adm-muted ed-tip">Haz clic en un elemento para seleccionarlo; arrástralo para moverlo y usa el cuadro azul de la esquina para cambiar su tamaño.</p>
        </section>

        <!-- Propiedades -->
        <aside class="adm-card ed-props" aria-label="Propiedades">
          <template v-if="selected">
            <h2 class="ed-h">{{ { text: 'Texto', image: 'Imagen', shape: 'Forma' }[selected.type] }}</h2>

            <template v-if="selected.type === 'text'">
              <label class="adm-field">Contenido
                <textarea v-model="selected.text" rows="3" maxlength="600" />
              </label>
              <div class="ed-chips">
                <span class="adm-muted">Datos automáticos:</span>
                <button v-for="p in CERT_PLACEHOLDERS" :key="p.key" type="button" class="ed-chip" :title="p.label" @click="insertPlaceholder(p.key)" v-text="chipLabel(p.key)" />
              </div>
              <label class="adm-field">Fuente
                <select v-model="selected.font"><option v-for="f in CERT_FONTS" :key="f.value" :value="f.value">{{ f.label }}</option></select>
              </label>
              <div class="ed-2">
                <label class="adm-field">Tamaño <input type="number" min="6" max="160" :value="selected.size" @input="selected.size = num(($event.target as HTMLInputElement).value, 6, 160)"></label>
                <label class="adm-field">Color <input v-model="selected.color" type="color"></label>
              </div>
              <div class="adm-row">
                <label class="ed-check"><input v-model="selected.bold" type="checkbox"> Negrita</label>
                <label class="ed-check"><input v-model="selected.italic" type="checkbox"> Cursiva</label>
                <label class="ed-check"><input v-model="selected.uppercase" type="checkbox"> MAYÚSCULAS</label>
              </div>
              <div class="ed-2">
                <label class="adm-field">Alineación
                  <select v-model="selected.align"><option value="left">Izquierda</option><option value="center">Centro</option><option value="right">Derecha</option></select>
                </label>
                <label class="adm-field">Espaciado <input type="number" min="-5" max="30" :value="selected.letterSpacing" @input="selected.letterSpacing = num(($event.target as HTMLInputElement).value, -5, 30)"></label>
              </div>
            </template>

            <template v-else-if="selected.type === 'image'">
              <label class="adm-field">Ajuste
                <select v-model="selected.fit"><option value="contain">Completa (sin recortar)</option><option value="cover">Rellenar el recuadro</option></select>
              </label>
              <p class="adm-muted ed-tip">Al cambiar el tamaño se conserva la proporción (mantén Mayús para deformar).</p>
            </template>

            <template v-else>
              <label class="adm-field">Forma
                <select v-model="selected.shape"><option value="rect">Rectángulo</option><option value="ellipse">Círculo / óvalo</option><option value="line">Línea</option></select>
              </label>
              <div v-if="selected.shape !== 'line'" class="ed-2">
                <label class="adm-field">Relleno
                  <span class="adm-row"><input type="color" :value="selected.fill ?? '#ffffff'" @input="selected.fill = ($event.target as HTMLInputElement).value"><button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="selected.fill = null">Sin relleno</button></span>
                </label>
              </div>
              <div class="ed-2">
                <label class="adm-field">{{ selected.shape === 'line' ? 'Color' : 'Borde' }}
                  <input type="color" :value="selected.stroke ?? '#000000'" @input="selected.stroke = ($event.target as HTMLInputElement).value">
                </label>
                <label class="adm-field">Grosor <input type="number" min="0" max="40" :value="selected.strokeWidth" @input="selected.strokeWidth = num(($event.target as HTMLInputElement).value, 0, 40)"></label>
              </div>
              <label v-if="selected.shape === 'rect'" class="adm-field">Esquinas redondeadas <input type="number" min="0" max="400" :value="selected.radius" @input="selected.radius = num(($event.target as HTMLInputElement).value, 0, 400)"></label>
            </template>

            <h3 class="ed-h">Posición y tamaño</h3>
            <div class="ed-4">
              <label class="adm-field">X <input type="number" :value="selected.x" @input="selected.x = num(($event.target as HTMLInputElement).value, -CERT_W, CERT_W * 2)"></label>
              <label class="adm-field">Y <input type="number" :value="selected.y" @input="selected.y = num(($event.target as HTMLInputElement).value, -CERT_H, CERT_H * 2)"></label>
              <label class="adm-field">Ancho <input type="number" min="4" :value="selected.w" @input="selected.w = num(($event.target as HTMLInputElement).value, 4, CERT_W * 2)"></label>
              <label class="adm-field">Alto <input type="number" min="4" :value="selected.h" @input="selected.h = num(($event.target as HTMLInputElement).value, 4, CERT_H * 2)"></label>
            </div>
            <div class="ed-2">
              <label class="adm-field">Giro (°) <input type="number" min="-180" max="180" :value="selected.rotation" @input="selected.rotation = num(($event.target as HTMLInputElement).value, -180, 180)"></label>
              <label class="adm-field">Opacidad <input type="range" min="0.1" max="1" step="0.05" :value="selected.opacity" @input="selected.opacity = Number(($event.target as HTMLInputElement).value)"></label>
            </div>
            <div class="adm-row">
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="center('x')">Centrar horizontal</button>
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="center('y')">Centrar vertical</button>
            </div>
            <div class="adm-row">
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="moveLayer('top')">Traer al frente</button>
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="moveLayer('bottom')">Enviar al fondo</button>
            </div>
            <div class="adm-row">
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="duplicateSelected">Duplicar</button>
              <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" @click="removeSelected">Borrar elemento</button>
            </div>
          </template>
          <p v-else class="adm-muted">Selecciona un elemento del lienzo para cambiar su texto, color, fuente o tamaño.</p>
        </aside>
      </div>

      <!-- Biblioteca de imágenes -->
      <section class="adm-card adm-field" style="gap: 12px" aria-labelledby="lib-title">
        <h2 id="lib-title" class="ed-h">Firmas, logos e imágenes</h2>
        <form class="adm-row" style="align-items: flex-end" @submit.prevent="upload">
          <label class="adm-field">Archivo (PNG o JPG, hasta 2 MB)
            <input ref="fileInput" type="file" accept="image/png,image/jpeg" required>
          </label>
          <label class="adm-field">Tipo
            <select v-model="upKind"><option v-for="(l, k) in KINDS" :key="k" :value="k">{{ l }}</option></select>
          </label>
          <label class="adm-field">Nombre (opcional)
            <input v-model="upName" maxlength="120" placeholder="Ej.: Firma del rector">
          </label>
          <button class="adm-btn" :disabled="uploading">{{ uploading ? 'Subiendo…' : 'Subir imagen' }}</button>
        </form>
        <p class="adm-muted ed-tip">Consejo: para las firmas usa PNG con fondo transparente.</p>
        <div v-if="lib?.assets.length" class="ed-lib">
          <figure v-for="a in lib.assets" :key="a.id" class="ed-asset">
            <img :src="`/api/certificate-assets/${a.id}`" :alt="a.name" loading="lazy">
            <figcaption>
              <strong>{{ a.name }}</strong>
              <span class="adm-muted">{{ KINDS[a.kind] }} · {{ a.width }}×{{ a.height }}</span>
            </figcaption>
            <div class="adm-row">
              <button type="button" class="adm-btn adm-btn-sm" @click="addImage(a)">Agregar</button>
              <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="design.backgroundAssetId = a.id">Fondo</button>
              <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" :aria-label="`Borrar ${a.name}`" @click="deleteAsset(a)">✕</button>
            </div>
          </figure>
        </div>
        <p v-else class="adm-muted">Aún no hay imágenes. Sube la firma o el logo de la institución.</p>
      </section>

      <!-- Cursos -->
      <section class="adm-card adm-field" style="gap: 12px" aria-labelledby="courses-title">
        <div class="adm-row" style="justify-content: space-between">
          <h2 id="courses-title" class="ed-h">Cursos que usan esta plantilla ({{ chosen.size }})</h2>
          <button type="button" class="adm-btn" :disabled="savingCourses" @click="saveCourses">{{ savingCourses ? 'Guardando…' : 'Guardar cursos' }}</button>
        </div>
        <p class="adm-muted">Los estudiantes que terminen estos cursos reciben el certificado con este diseño. Un curso solo puede tener una plantilla: si eliges uno que usa otra, pasa a usar esta.</p>
        <input v-model="courseFilter" type="search" placeholder="Buscar curso o área…" aria-label="Buscar curso">
        <div class="adm-table-wrap" style="max-height: 360px; overflow: auto">
          <table class="adm-table">
            <thead><tr><th style="width: 40px" /><th>Curso</th><th>Área</th><th>Plantilla actual</th></tr></thead>
            <tbody>
              <tr v-for="c in visibleCourses" :key="c.slug">
                <td><input type="checkbox" :checked="chosen.has(c.slug)" :aria-label="`Usar en ${c.title}`" @change="toggleCourse(c.slug)"></td>
                <td>{{ c.title }} <span v-if="c.status !== 'published'" class="adm-badge warn">{{ COURSE_STATUS_LABELS[c.status as CourseStatus] ?? c.status }}</span></td>
                <td>{{ c.area }}</td>
                <td class="adm-muted">{{ c.template_id === id ? 'Esta' : (c.template_name ?? 'Por defecto') }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.ed-name {
  font-size: 1.4rem;
  font-weight: 700;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 4px 8px;
  background: transparent;
}
.ed-name:hover,
.ed-name:focus {
  border-color: #d1d5db;
  background: #fff;
}
.ed-layout {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr) 280px;
  gap: 12px;
  align-items: start;
}
@media (max-width: 1100px) {
  .ed-layout {
    grid-template-columns: 1fr;
  }
}
.ed-tools,
.ed-props {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ed-tools .adm-btn {
  justify-content: flex-start;
}
.ed-stage {
  background: repeating-conic-gradient(#e5e7eb 0% 25%, #f3f4f6 0% 50%) 50% / 20px 20px;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  padding: 16px;
  min-width: 0;
  box-shadow: inset 0 0 0 1px #fff;
}
.ed-stage :deep(.cc-wrap) {
  box-shadow: 0 6px 24px rgb(0 0 0 / 0.15);
}
.ed-h {
  font-size: 0.95rem;
  font-weight: 700;
  margin: 6px 0 2px;
}
.ed-tip {
  font-size: 0.8rem;
  margin-top: 6px;
}
.ed-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
}
.ed-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.ed-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.ed-4 input,
.ed-2 input[type='number'] {
  width: 100%;
  min-width: 0;
}
.ed-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 0.8rem;
}
.ed-chip {
  border: 1px solid #c7d2fe;
  background: #eef2ff;
  color: #3730a3;
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 0.75rem;
}
.ed-lib {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 12px;
}
.ed-asset {
  margin: 0;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ed-asset img {
  width: 100%;
  height: 90px;
  object-fit: contain;
  background: repeating-conic-gradient(#eee 0% 25%, #fff 0% 50%) 50% / 12px 12px;
  border-radius: 4px;
}
.ed-asset figcaption {
  display: flex;
  flex-direction: column;
  font-size: 0.85rem;
}
</style>
