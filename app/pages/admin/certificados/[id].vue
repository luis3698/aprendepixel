<script setup lang="ts">
/**
 * Editor visual de certificados (pantalla completa): hoja A4 horizontal sobre una mesa de trabajo, con reglas en mm,
 * marcas de corte, guías de alineación, zoom, capas y un inspector con las propiedades del elemento elegido.
 * Los textos admiten datos automáticos ({{nombre}}, {{curso}}…). El diseño se valida en el servidor al guardar.
 */
definePageMeta({ layout: false, middleware: 'admin' })

type Asset = { id: string; name: string; kind: 'signature' | 'logo' | 'image'; width: number; height: number; size: number }
type CourseRow = { slug: string; title: string; status: string; area: string; template_id: string | null; template_name: string | null }
type Detail = { id: string; name: string; design: CertDesign; updatedAt: string; courses: CourseRow[] }
type Panel = 'elements' | 'images' | 'background' | 'layers' | 'courses'

const route = useRoute()
const id = String(route.params.id)
const { data, error, refresh } = await useFetch<Detail>(`/api/admin/certificates/templates/${id}`)
const { data: lib, refresh: refreshLib } = await useFetch<{ assets: Asset[] }>('/api/admin/certificates/assets')
useSeoMeta({ title: () => `${data.value?.name ?? 'Plantilla'} · Editor de certificados`, robots: 'noindex' })

const name = ref(data.value?.name ?? '')
const design = ref<CertDesign>(structuredClone(toRaw(data.value?.design)) ?? defaultCertDesign())
const selectedId = ref<string | null>(null)
const selected = computed(() => design.value.elements.find((e) => e.id === selectedId.value) ?? null)
const panel = ref<Panel>('elements')
const sample = ref(true)
const saving = ref(false)
const dirty = ref(false)
const toast = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | undefined
function notify(tone: 'ok' | 'error', text: string) {
  toast.value = { tone, text }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = null), tone === 'error' ? 6000 : 2800)
}

// ── Deshacer / rehacer ─────────────────────────────────────────
const past = ref<string[]>([])
const future = ref<string[]>([])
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
      past.value.push(lastSnap)
      if (past.value.length > 80) past.value.shift()
      future.value = []
      lastSnap = now
    }, 300)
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
  const prev = past.value.pop()
  if (!prev) return
  future.value.push(JSON.stringify(design.value))
  restore(prev)
}
function redo() {
  const next = future.value.pop()
  if (!next) return
  past.value.push(JSON.stringify(design.value))
  restore(next)
}

// ── Zoom ───────────────────────────────────────────────────────
const stage = ref<HTMLElement>()
const stageSize = ref({ w: 900, h: 640 })
const zoomMode = ref<'fit' | number>('fit')
const fitZoom = computed(() => Math.max(0.2, Math.min(2, (stageSize.value.w - 112) / CERT_W, (stageSize.value.h - 112) / CERT_H)))
const zoom = computed(() => (zoomMode.value === 'fit' ? fitZoom.value : zoomMode.value))
const ZOOM_STEPS = [0.25, 0.33, 0.5, 0.67, 0.75, 0.9, 1, 1.25, 1.5, 2]
function zoomBy(dir: 1 | -1) {
  const z = zoom.value
  const next = dir > 0 ? ZOOM_STEPS.find((s) => s > z + 0.001) : [...ZOOM_STEPS].reverse().find((s) => s < z - 0.001)
  if (next) zoomMode.value = next
}
let stageRo: ResizeObserver | undefined
onMounted(() => {
  if (!stage.value) return
  stageRo = new ResizeObserver(([e]) => (stageSize.value = { w: e!.contentRect.width, h: e!.contentRect.height }))
  stageRo.observe(stage.value)
})
const pageW = computed(() => Math.round(CERT_W * zoom.value))
const pageH = computed(() => Math.round(CERT_H * zoom.value))
/** Marcas de la regla cada 10 mm (con número cada 50 mm). */
const rulerX = computed(() => Array.from({ length: 30 }, (_, i) => i * 10).filter((m) => m <= 297))
const rulerY = computed(() => Array.from({ length: 22 }, (_, i) => i * 10).filter((m) => m <= 210))

// ── Elementos ──────────────────────────────────────────────────
const SWATCHES = ['#1C2430', '#14532D', '#0F3D91', '#7A1F2B', '#B8860B', '#6B7280', '#FFFFFF', '#000000']
const base = (w: number, h: number, y?: number) => ({ id: newElementId(), x: Math.round((CERT_W - w) / 2), y: Math.round(y ?? (CERT_H - h) / 2), w, h, rotation: 0, opacity: 1 })
function add(el: CertElement) {
  design.value.elements.push(el)
  selectedId.value = el.id
}
const text = (t: string, w: number, h: number, extra: Partial<CertText> = {}, y?: number): CertText => ({
  ...base(w, h, y),
  type: 'text',
  text: t,
  font: 'atkinson',
  size: 24,
  bold: false,
  italic: false,
  color: '#1C2430',
  align: 'center',
  uppercase: false,
  letterSpacing: 0,
  ...extra,
})
const TEXT_PRESETS = [
  { label: 'Título', hint: 'Clásica, grande', make: () => text('Certificado de logro', 820, 84, { font: 'serif', size: 56, bold: true }) },
  { label: 'Subtítulo', hint: 'Texto de apoyo', make: () => text('Se otorga a', 700, 44, { size: 26, color: '#4B5563' }) },
  { label: 'Párrafo', hint: 'Texto largo, a la izquierda', make: () => text('Escribe aquí el texto del certificado.', 620, 96, { size: 18, align: 'left', color: '#374151' }) },
  { label: 'Nombre del estudiante', hint: 'Manuscrita · {{nombre}}', make: () => text('{{nombre}}', 760, 100, { font: 'script', size: 66 }) },
  { label: 'Nombre del curso', hint: '{{curso}}', make: () => text('{{curso}}', 820, 60, { font: 'serif', size: 36, bold: true }) },
  { label: 'Fecha', hint: '{{fecha}}', make: () => text('Bogotá, {{fecha}}', 520, 34, { size: 18, color: '#4B5563' }) },
  { label: 'Código de verificación', hint: '{{codigo}} y {{url}}', make: () => text('Código {{codigo}} · Verifícalo en {{url}}', 620, 26, { size: 12, color: '#6B7280' }) },
]
const SHAPE_PRESETS = [
  { label: 'Rectángulo', icon: 'shapes', make: (): CertShape => ({ ...base(260, 160), type: 'shape', shape: 'rect', fill: '#F3F4F6', stroke: null, strokeWidth: 0, radius: 0 }) },
  { label: 'Círculo', icon: 'shapes', make: (): CertShape => ({ ...base(160, 160), type: 'shape', shape: 'ellipse', fill: '#F3F4F6', stroke: null, strokeWidth: 0, radius: 0 }) },
  { label: 'Línea', icon: 'shapes', make: (): CertShape => ({ ...base(420, 10), type: 'shape', shape: 'line', fill: null, stroke: '#1C2430', strokeWidth: 2, radius: 0 }) },
  { label: 'Marco', icon: 'shapes', make: (): CertShape => ({ ...base(CERT_W - 60, CERT_H - 60), type: 'shape', shape: 'rect', fill: null, stroke: '#14532D', strokeWidth: 8, radius: 0 }) },
  { label: 'Sello', icon: 'shapes', make: (): CertShape => ({ ...base(150, 150), type: 'shape', shape: 'ellipse', fill: null, stroke: '#B8860B', strokeWidth: 5, radius: 0 }) },
]
function addSignature() {
  const y = CERT_H - 190
  const line: CertShape = { ...base(300, 10, y), x: 150, type: 'shape', shape: 'line', fill: null, stroke: '#1C2430', strokeWidth: 1.5, radius: 0 }
  design.value.elements.push(line)
  add({ ...text('Nombre y cargo', 300, 30, { size: 16, color: '#374151' }, y + 14), x: 150 })
}
function addImage(a: Asset) {
  const maxW = a.kind === 'logo' ? 180 : a.kind === 'signature' ? 260 : 420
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
  add({ ...structuredClone(toRaw(selected.value)), id: newElementId(), x: selected.value.x + 16, y: selected.value.y + 16, locked: false })
}
function moveLayer(elId: string, dir: 1 | -1 | 'top' | 'bottom') {
  const els = design.value.elements
  const i = els.findIndex((e) => e.id === elId)
  if (i < 0) return
  const [el] = els.splice(i, 1)
  const to = dir === 'top' ? els.length : dir === 'bottom' ? 0 : Math.max(0, Math.min(els.length, i + dir))
  els.splice(to, 0, el!)
}
function alignToPage(where: 'left' | 'centerH' | 'right' | 'top' | 'middle' | 'bottom') {
  const el = selected.value
  if (!el || el.locked) return
  if (where === 'left') el.x = 0
  if (where === 'centerH') el.x = Math.round((CERT_W - el.w) / 2)
  if (where === 'right') el.x = CERT_W - el.w
  if (where === 'top') el.y = 0
  if (where === 'middle') el.y = Math.round((CERT_H - el.h) / 2)
  if (where === 'bottom') el.y = CERT_H - el.h
}
const layerLabel = (el: CertElement) => {
  if (el.type === 'text') return el.text.replace(/\s+/g, ' ').trim().slice(0, 34) || 'Texto vacío'
  if (el.type === 'image') return lib.value?.assets.find((a) => a.id === el.assetId)?.name ?? 'Imagen'
  return { rect: 'Rectángulo', ellipse: 'Círculo', line: 'Línea' }[el.shape]
}
const layerIcon = (el: CertElement) => (el.type === 'text' ? 'text' : el.type === 'image' ? 'image' : 'shapes')
const layers = computed(() => [...design.value.elements].reverse())

// ── Arrastrar, cambiar tamaño y guías de alineación ────────────
const guides = ref<{ x: number[]; y: number[] }>({ x: [], y: [] })
let drag: { id: string; mode: 'move' | ResizeCorner; sx: number; sy: number; x: number; y: number; w: number; h: number; ratio: number } | null = null
function onDragStart(elId: string, e: PointerEvent, mode: 'move' | ResizeCorner) {
  const el = design.value.elements.find((x) => x.id === elId)
  if (!el) return
  drag = { id: elId, mode, sx: e.clientX, sy: e.clientY, x: el.x, y: el.y, w: el.w, h: el.h, ratio: el.w / el.h }
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', onDragEnd, { once: true })
}
/** Acerca un valor a la línea más cercana si está a menos de `tol` px; devuelve el desplazamiento y la línea usada. */
function snap(values: number[], lines: number[], tol: number) {
  let best: { delta: number; line: number } | null = null
  for (const v of values) {
    for (const l of lines) {
      const d = l - v
      if (Math.abs(d) <= tol && (!best || Math.abs(d) < Math.abs(best.delta))) best = { delta: d, line: l }
    }
  }
  return best
}
function onDragMove(e: PointerEvent) {
  if (!drag) return
  const el = design.value.elements.find((x) => x.id === drag!.id)
  if (!el) return
  const dx = (e.clientX - drag.sx) / zoom.value
  const dy = (e.clientY - drag.sy) / zoom.value
  if (drag.mode === 'move') {
    let x = drag.x + dx
    let y = drag.y + dy
    const gx: number[] = []
    const gy: number[] = []
    // Con Alt se mueve libremente, sin imanes.
    if (!e.altKey) {
      const others = design.value.elements.filter((o) => o.id !== el.id && !o.hidden)
      const linesX = [0, CERT_W / 2, CERT_W, ...others.flatMap((o) => [o.x, o.x + o.w / 2, o.x + o.w])]
      const linesY = [0, CERT_H / 2, CERT_H, ...others.flatMap((o) => [o.y, o.y + o.h / 2, o.y + o.h])]
      const tol = 6 / zoom.value
      const sx = snap([x, x + el.w / 2, x + el.w], linesX, tol)
      const sy = snap([y, y + el.h / 2, y + el.h], linesY, tol)
      if (sx) {
        x += sx.delta
        gx.push(sx.line)
      }
      if (sy) {
        y += sy.delta
        gy.push(sy.line)
      }
    }
    el.x = Math.round(x)
    el.y = Math.round(y)
    guides.value = { x: gx, y: gy }
    return
  }
  // Cambiar tamaño desde la esquina elegida (las imágenes conservan su proporción salvo con Mayús).
  const left = drag.mode === 'nw' || drag.mode === 'sw'
  const top = drag.mode === 'nw' || drag.mode === 'ne'
  let w = Math.max(8, drag.w + (left ? -dx : dx))
  let h = Math.max(4, drag.h + (top ? -dy : dy))
  if (el.type === 'image' && !e.shiftKey) h = Math.max(4, w / drag.ratio)
  w = Math.round(w)
  h = Math.round(h)
  el.w = w
  el.h = h
  el.x = left ? drag.x + drag.w - w : drag.x
  el.y = top ? drag.y + drag.h - h : drag.y
}
function onDragEnd() {
  drag = null
  guides.value = { x: [], y: [] }
  window.removeEventListener('pointermove', onDragMove)
}

// ── Teclado ────────────────────────────────────────────────────
const showShortcuts = ref(false)
function onKey(e: KeyboardEvent) {
  const mod = e.ctrlKey || e.metaKey
  if (mod && e.key.toLowerCase() === 's') {
    e.preventDefault()
    return void save()
  }
  const tag = (e.target as HTMLElement)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (mod && e.key.toLowerCase() === 'z') return void (e.preventDefault(), e.shiftKey ? redo() : undo())
  if (mod && e.key.toLowerCase() === 'y') return void (e.preventDefault(), redo())
  if (mod && e.key === '0') return void (e.preventDefault(), (zoomMode.value = 'fit'))
  if (mod && (e.key === '+' || e.key === '=')) return void (e.preventDefault(), zoomBy(1))
  if (mod && e.key === '-') return void (e.preventDefault(), zoomBy(-1))
  if (e.key === 'Escape') return void ((selectedId.value = null), (showShortcuts.value = false))
  const el = selected.value
  if (!el) return
  if (mod && e.key.toLowerCase() === 'd') return void (e.preventDefault(), duplicateSelected())
  if (e.key === 'Delete' || e.key === 'Backspace') return void (e.preventDefault(), removeSelected())
  if (el.locked) return
  const step = e.shiftKey ? 10 : 1
  const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
  const m = moves[e.key]
  if (m) {
    e.preventDefault()
    el.x += m[0]
    el.y += m[1]
  }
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
  stageRo?.disconnect()
  onDragEnd()
})
onBeforeRouteLeave(() => (dirty.value ? confirm('Tienes cambios sin guardar. ¿Salir de todos modos?') : true))

// ── Guardar ────────────────────────────────────────────────────
async function save() {
  if (saving.value || name.value.trim().length < 3) return
  saving.value = true
  try {
    await $fetch(`/api/admin/certificates/templates/${id}`, { method: 'PUT', body: { name: name.value.trim(), design: design.value } })
    dirty.value = false
    notify('ok', 'Cambios guardados.')
  } catch (e) {
    notify('error', apiError(e).message)
  } finally {
    saving.value = false
  }
}

// ── Imágenes ───────────────────────────────────────────────────
const KINDS = { signature: 'Firma', logo: 'Logo', image: 'Imagen o fondo' } as const
const upKind = ref<keyof typeof KINDS>('signature')
const uploading = ref(false)
const dropping = ref(false)
const fileInput = ref<HTMLInputElement>()
async function uploadFile(file: File) {
  if (!/^image\/(png|jpeg)$/.test(file.type)) return notify('error', 'Solo se aceptan imágenes PNG o JPG.')
  if (file.size > 2 * 1024 * 1024) return notify('error', 'La imagen pesa más de 2 MB. Redúcela e inténtalo de nuevo.')
  uploading.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('kind', upKind.value)
    const a = await $fetch<Asset>('/api/admin/certificates/assets', { method: 'POST', body: fd })
    await refreshLib()
    if (a.kind !== 'image') addImage({ ...a, size: file.size })
    notify('ok', a.kind === 'image' ? `«${a.name}» está en la biblioteca.` : `«${a.name}» se agregó al certificado.`)
  } catch (e) {
    notify('error', apiError(e).message)
  } finally {
    uploading.value = false
    if (fileInput.value) fileInput.value.value = ''
  }
}
function onFiles(files: FileList | null | undefined) {
  dropping.value = false
  const f = files?.[0]
  if (f) uploadFile(f)
}
async function deleteAsset(a: Asset) {
  if (design.value.elements.some((e) => e.type === 'image' && e.assetId === a.id) || design.value.backgroundAssetId === a.id) {
    return notify('error', 'Esta imagen está en el certificado. Quítala del lienzo y guarda antes de borrarla.')
  }
  if (!confirm(`¿Borrar «${a.name}» de la biblioteca?`)) return
  try {
    await $fetch(`/api/admin/certificates/assets/${a.id}`, { method: 'DELETE' })
    await refreshLib()
  } catch (e) {
    notify('error', apiError(e).message)
  }
}

// ── Cursos ─────────────────────────────────────────────────────
const courseFilter = ref('')
const chosen = ref(new Set((data.value?.courses ?? []).filter((c) => c.template_id === id).map((c) => c.slug)))
const coursesDirty = ref(false)
const visibleCourses = computed(() => {
  const q = courseFilter.value.trim().toLowerCase()
  return (data.value?.courses ?? []).filter((c) => !q || `${c.title} ${c.area}`.toLowerCase().includes(q))
})
function toggleCourse(slug: string) {
  const s = new Set(chosen.value)
  if (s.has(slug)) s.delete(slug)
  else s.add(slug)
  chosen.value = s
  coursesDirty.value = true
}
const savingCourses = ref(false)
async function saveCourses() {
  savingCourses.value = true
  try {
    const r = await $fetch<{ courses: number }>(`/api/admin/certificates/templates/${id}/courses`, { method: 'PUT', body: { courseSlugs: [...chosen.value] } })
    await refresh()
    coursesDirty.value = false
    notify('ok', `${r.courses} curso(s) usan esta plantilla.`)
  } catch (e) {
    notify('error', apiError(e).message)
  } finally {
    savingCourses.value = false
  }
}

// ── Inspector ──────────────────────────────────────────────────
const previewData = computed<Partial<CertData>>(() => (sample.value ? SAMPLE_CERT_DATA : {}))
const chipLabel = (k: string) => `{${'{'}${k}}${'}'}`
function insertPlaceholder(key: string) {
  if (selected.value?.type !== 'text') return
  selected.value.text = `${selected.value.text}${chipLabel(key)}`
}
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min))
const numIn = (e: Event) => Number((e.target as HTMLInputElement).value)
function setMm(prop: 'x' | 'y' | 'w' | 'h', mm: number) {
  const el = selected.value
  if (!el) return
  const px = mmToPx(mm)
  el[prop] = prop === 'w' || prop === 'h' ? Math.max(4, px) : clamp(px, -CERT_W, CERT_W * 2)
}
const RAIL: { id: Panel; label: string; icon: string }[] = [
  { id: 'elements', label: 'Elementos', icon: 'text' },
  { id: 'images', label: 'Imágenes', icon: 'image' },
  { id: 'background', label: 'Fondo', icon: 'background' },
  { id: 'layers', label: 'Capas', icon: 'layers' },
  { id: 'courses', label: 'Cursos', icon: 'courses' },
]
const SHORTCUTS = [
  ['Ctrl + S', 'Guardar'],
  ['Ctrl + Z / Ctrl + Y', 'Deshacer / rehacer'],
  ['Ctrl + D', 'Duplicar el elemento'],
  ['Supr', 'Borrar el elemento'],
  ['Flechas', 'Mover 1 px (con Mayús, 10 px)'],
  ['Alt al arrastrar', 'Mover sin guías'],
  ['Mayús al cambiar tamaño', 'Deformar una imagen'],
  ['Ctrl + 0', 'Ajustar la hoja a la pantalla'],
  ['Esc', 'Quitar la selección'],
]
</script>

<template>
  <div class="st">
    <div v-if="error" class="st-error">
      <p>No encontramos esta plantilla.</p>
      <NuxtLink to="/admin/certificados" class="st-btn">Volver a certificados</NuxtLink>
    </div>

    <template v-else-if="data">
      <!-- Barra superior -->
      <header class="st-top">
        <NuxtLink to="/admin/certificados" class="st-icon-btn" aria-label="Volver a certificados" title="Volver a certificados"><AdminStudioIcon name="back" /></NuxtLink>
        <div class="st-title">
          <label for="st-name" class="sr-only">Nombre de la plantilla</label>
          <input id="st-name" v-model="name" maxlength="120" class="st-name" spellcheck="false">
          <span class="st-state" :class="dirty ? 'is-dirty' : 'is-saved'" role="status">
            <span class="st-dot" aria-hidden="true" />{{ saving ? 'Guardando…' : dirty ? 'Cambios sin guardar' : 'Guardado' }}
          </span>
        </div>
        <div class="st-top-actions">
          <button type="button" class="st-icon-btn" :disabled="!past.length" title="Deshacer (Ctrl + Z)" aria-label="Deshacer" @click="undo"><AdminStudioIcon name="undo" /></button>
          <button type="button" class="st-icon-btn" :disabled="!future.length" title="Rehacer (Ctrl + Y)" aria-label="Rehacer" @click="redo"><AdminStudioIcon name="redo" /></button>
          <span class="st-sep" aria-hidden="true" />
          <label class="st-switch" title="Muestra los datos automáticos con un ejemplo">
            <input v-model="sample" type="checkbox" role="switch">
            <span class="st-switch-track" aria-hidden="true"><span class="st-switch-thumb" /></span>
            Datos de ejemplo
          </label>
          <button type="button" class="st-icon-btn" title="Atajos de teclado" aria-label="Atajos de teclado" @click="showShortcuts = !showShortcuts"><AdminStudioIcon name="keyboard" /></button>
          <button type="button" class="st-btn st-btn-primary" :disabled="saving || !dirty || name.trim().length < 3" @click="save">{{ saving ? 'Guardando…' : 'Guardar' }}</button>
        </div>
      </header>

      <div class="st-body">
        <!-- Riel de secciones -->
        <nav class="st-rail" aria-label="Herramientas">
          <button
            v-for="r in RAIL"
            :key="r.id"
            type="button"
            class="st-rail-btn"
            :class="panel === r.id && 'is-active'"
            :aria-pressed="panel === r.id"
            @click="panel = r.id"
          >
            <AdminStudioIcon :name="r.icon" :size="20" />
            <span>{{ r.label }}</span>
          </button>
        </nav>

        <!-- Panel de la sección elegida -->
        <aside class="st-panel" :aria-label="RAIL.find((r) => r.id === panel)?.label">
          <template v-if="panel === 'elements'">
            <h2 class="st-h">Texto</h2>
            <div class="st-presets">
              <button v-for="p in TEXT_PRESETS" :key="p.label" type="button" class="st-preset" @click="add(p.make())">
                <span class="st-preset-name" :class="`is-${p.label === 'Título' ? 'serif' : p.label === 'Nombre del estudiante' ? 'script' : 'sans'}`">{{ p.label }}</span>
                <span class="st-preset-hint">{{ p.hint }}</span>
              </button>
            </div>
            <h2 class="st-h">Formas</h2>
            <div class="st-shape-grid">
              <button v-for="s in SHAPE_PRESETS" :key="s.label" type="button" class="st-shape" @click="add(s.make())">
                <span class="st-shape-swatch" :class="`is-${s.label.toLowerCase()}`" aria-hidden="true" />
                {{ s.label }}
              </button>
              <button type="button" class="st-shape" @click="addSignature">
                <span class="st-shape-swatch is-firma" aria-hidden="true" />
                Bloque de firma
              </button>
            </div>
          </template>

          <template v-else-if="panel === 'images'">
            <h2 class="st-h">Subir imagen</h2>
            <div class="st-seg" role="radiogroup" aria-label="Tipo de imagen">
              <button v-for="(l, k) in KINDS" :key="k" type="button" role="radio" :aria-checked="upKind === k" :class="upKind === k && 'is-on'" @click="upKind = k">{{ l }}</button>
            </div>
            <label
              class="st-drop"
              :class="[dropping && 'is-over', uploading && 'is-busy']"
              @dragover.prevent="dropping = true"
              @dragleave="dropping = false"
              @drop.prevent="onFiles($event.dataTransfer?.files)"
            >
              <AdminStudioIcon name="upload" :size="22" />
              <strong>{{ uploading ? 'Subiendo…' : 'Arrastra un PNG o JPG aquí' }}</strong>
              <span>o haz clic para elegirlo · máximo 2 MB</span>
              <input ref="fileInput" type="file" accept="image/png,image/jpeg" class="sr-only" @change="onFiles(($event.target as HTMLInputElement).files)">
            </label>
            <p class="st-note">Para las firmas usa PNG con fondo transparente.</p>
            <h2 class="st-h">Biblioteca</h2>
            <div v-if="lib?.assets.length" class="st-assets">
              <figure v-for="a in lib.assets" :key="a.id" class="st-asset">
                <button type="button" class="st-asset-thumb" :title="`Agregar «${a.name}» al certificado`" @click="addImage(a)">
                  <img :src="`/api/certificate-assets/${a.id}`" :alt="a.name" loading="lazy">
                </button>
                <figcaption>
                  <span class="st-asset-name">{{ a.name }}</span>
                  <span class="st-asset-meta">{{ KINDS[a.kind] }}</span>
                </figcaption>
                <div class="st-asset-actions">
                  <button type="button" class="st-link" @click="design.backgroundAssetId = a.id">Usar de fondo</button>
                  <button type="button" class="st-icon-btn is-sm" :aria-label="`Borrar ${a.name}`" title="Borrar de la biblioteca" @click="deleteAsset(a)"><AdminStudioIcon name="trash" :size="15" /></button>
                </div>
              </figure>
            </div>
            <p v-else class="st-empty">Aún no hay imágenes. Sube la firma o el logo de la institución.</p>
          </template>

          <template v-else-if="panel === 'background'">
            <h2 class="st-h">Color de la hoja</h2>
            <div class="st-swatches">
              <button v-for="c in ['#FFFFFF', '#FFFDF7', '#F8F5EC', '#F1F5F2', '#EEF3FA', '#FBF1F1']" :key="c" type="button" class="st-swatch" :class="design.background.toLowerCase() === c.toLowerCase() && 'is-on'" :style="{ background: c }" :aria-label="`Color ${c}`" @click="design.background = c" />
              <label class="st-swatch is-custom" title="Otro color"><input v-model="design.background" type="color" aria-label="Otro color de fondo"></label>
            </div>
            <h2 class="st-h">Imagen de fondo</h2>
            <template v-if="design.backgroundAssetId">
              <img class="st-bg-preview" :src="`/api/certificate-assets/${design.backgroundAssetId}`" alt="Imagen de fondo actual">
              <button type="button" class="st-btn st-btn-ghost" @click="design.backgroundAssetId = null">Quitar imagen de fondo</button>
            </template>
            <p v-else class="st-empty">Sin imagen. En «Imágenes», sube una de tipo «Imagen o fondo» y pulsa «Usar de fondo».</p>
          </template>

          <template v-else-if="panel === 'layers'">
            <h2 class="st-h">Capas <span class="st-count">{{ layers.length }}</span></h2>
            <p class="st-note">La de arriba se ve por encima de las demás.</p>
            <ul class="st-layers">
              <li v-for="(el, i) in layers" :key="el.id" class="st-layer" :class="[selectedId === el.id && 'is-sel', el.hidden && 'is-hidden']">
                <button type="button" class="st-layer-main" @click="selectedId = el.id">
                  <AdminStudioIcon :name="layerIcon(el)" :size="16" />
                  <span>{{ layerLabel(el) }}</span>
                </button>
                <button type="button" class="st-icon-btn is-sm" :aria-label="el.hidden ? 'Mostrar' : 'Ocultar'" :title="el.hidden ? 'Mostrar' : 'Ocultar'" @click="el.hidden = !el.hidden"><AdminStudioIcon :name="el.hidden ? 'eyeOff' : 'eye'" :size="15" /></button>
                <button type="button" class="st-icon-btn is-sm" :aria-label="el.locked ? 'Desbloquear' : 'Bloquear'" :title="el.locked ? 'Desbloquear' : 'Bloquear'" @click="el.locked = !el.locked"><AdminStudioIcon :name="el.locked ? 'lock' : 'unlock'" :size="15" /></button>
                <button type="button" class="st-icon-btn is-sm" :disabled="i === 0" aria-label="Subir capa" title="Subir" @click="moveLayer(el.id, 1)"><AdminStudioIcon name="up" :size="15" /></button>
                <button type="button" class="st-icon-btn is-sm" :disabled="i === layers.length - 1" aria-label="Bajar capa" title="Bajar" @click="moveLayer(el.id, -1)"><AdminStudioIcon name="down" :size="15" /></button>
              </li>
            </ul>
            <p v-if="!layers.length" class="st-empty">La hoja está vacía. Agrega textos o formas desde «Elementos».</p>
          </template>

          <template v-else>
            <h2 class="st-h">Cursos que usan esta plantilla <span class="st-count">{{ chosen.size }}</span></h2>
            <p class="st-note">Quienes terminen estos cursos reciben el certificado con este diseño. Un curso solo usa una plantilla.</p>
            <input v-model="courseFilter" type="search" class="st-input" placeholder="Buscar curso o área" aria-label="Buscar curso">
            <ul class="st-courses">
              <li v-for="c in visibleCourses" :key="c.slug">
                <label class="st-course">
                  <input type="checkbox" :checked="chosen.has(c.slug)" @change="toggleCourse(c.slug)">
                  <span>
                    <span class="st-course-title">{{ c.title }}</span>
                    <span class="st-course-meta">{{ c.area }}<template v-if="c.template_id && c.template_id !== id"> · usa «{{ c.template_name }}»</template><template v-if="c.status !== 'published'"> · {{ COURSE_STATUS_LABELS[c.status as CourseStatus] ?? c.status }}</template></span>
                  </span>
                </label>
              </li>
            </ul>
            <button type="button" class="st-btn st-btn-primary st-block" :disabled="savingCourses || !coursesDirty" @click="saveCourses">{{ savingCourses ? 'Guardando…' : coursesDirty ? 'Guardar cursos' : 'Cursos guardados' }}</button>
          </template>
        </aside>

        <!-- Mesa de trabajo -->
        <main ref="stage" class="st-stage" @pointerdown.self="selectedId = null">
          <div class="st-sheet" :style="{ width: `${pageW + 112}px`, height: `${pageH + 112}px` }" @pointerdown.self="selectedId = null">
            <div class="st-ruler st-ruler-x" :style="{ width: `${pageW}px` }" aria-hidden="true">
              <span v-for="m in rulerX" :key="m" class="st-tick" :class="m % 50 === 0 && 'is-major'" :style="{ left: `${(m * pageW) / 297}px` }"><i v-if="m % 50 === 0">{{ m }}</i></span>
            </div>
            <div class="st-ruler st-ruler-y" :style="{ height: `${pageH}px` }" aria-hidden="true">
              <span v-for="m in rulerY" :key="m" class="st-tick" :class="m % 50 === 0 && 'is-major'" :style="{ top: `${(m * pageH) / 210}px` }"><i v-if="m % 50 === 0">{{ m }}</i></span>
            </div>
            <span v-for="c in ['tl', 'tr', 'bl', 'br']" :key="c" class="st-crop" :class="`is-${c}`" :style="{ '--pw': `${pageW}px`, '--ph': `${pageH}px` }" aria-hidden="true" />
            <div class="st-page">
              <CertificateCanvas
                :design="design"
                :data="previewData"
                :width="pageW"
                interactive
                :selected-id="selectedId"
                :guides="guides"
                @select="selectedId = $event"
                @drag-start="onDragStart"
              />
            </div>
          </div>
        </main>

        <!-- Inspector -->
        <aside class="st-inspector" aria-label="Propiedades">
          <template v-if="selected">
            <div class="st-insp-head">
              <AdminStudioIcon :name="layerIcon(selected)" />
              <h2>{{ { text: 'Texto', image: 'Imagen', shape: { rect: 'Rectángulo', ellipse: 'Círculo', line: 'Línea' }[selected.type === 'shape' ? selected.shape : 'rect'] }[selected.type] }}</h2>
              <span v-if="selected.locked" class="st-pill"><AdminStudioIcon name="lock" :size="12" /> Bloqueado</span>
            </div>

            <section v-if="selected.type === 'text'" class="st-sec">
              <label class="st-label" for="in-text">Contenido</label>
              <textarea id="in-text" v-model="selected.text" rows="3" maxlength="600" class="st-input" />
              <div class="st-chips" aria-label="Insertar dato automático">
                <button v-for="p in CERT_PLACEHOLDERS" :key="p.key" type="button" class="st-chip" :title="p.label" @click="insertPlaceholder(p.key)" v-text="chipLabel(p.key)" />
              </div>
            </section>

            <section v-if="selected.type === 'text'" class="st-sec">
              <h3 class="st-label">Tipografía</h3>
              <select v-model="selected.font" class="st-input" aria-label="Fuente" :style="{ fontFamily: certFontCss(selected.font) }">
                <option v-for="f in CERT_FONTS" :key="f.value" :value="f.value">{{ f.label }}</option>
              </select>
              <div class="st-row">
                <label class="st-num"><span>Tamaño</span><input type="number" min="6" max="160" :value="selected.size" @change="selected.size = clamp(numIn($event), 6, 160)"></label>
                <label class="st-num"><span>Espaciado</span><input type="number" min="-5" max="30" :value="selected.letterSpacing" @change="selected.letterSpacing = clamp(numIn($event), -5, 30)"></label>
              </div>
              <div class="st-row">
                <div class="st-seg is-icons" role="group" aria-label="Estilo">
                  <button type="button" :class="selected.bold && 'is-on'" :aria-pressed="selected.bold" title="Negrita" @click="selected.bold = !selected.bold"><b>B</b></button>
                  <button type="button" :class="selected.italic && 'is-on'" :aria-pressed="selected.italic" title="Cursiva" @click="selected.italic = !selected.italic"><i>I</i></button>
                  <button type="button" :class="selected.uppercase && 'is-on'" :aria-pressed="selected.uppercase" title="Mayúsculas" @click="selected.uppercase = !selected.uppercase">Aa</button>
                </div>
                <div class="st-seg is-icons" role="radiogroup" aria-label="Alineación del texto">
                  <button v-for="a in (['left', 'center', 'right'] as const)" :key="a" type="button" role="radio" :aria-checked="selected.align === a" :class="selected.align === a && 'is-on'" :title="{ left: 'Izquierda', center: 'Centro', right: 'Derecha' }[a]" @click="selected.align = a">
                    <AdminStudioIcon :name="{ left: 'textLeft', center: 'textCenter', right: 'textRight' }[a]" :size="16" />
                  </button>
                </div>
              </div>
              <h3 class="st-label">Color</h3>
              <div class="st-swatches">
                <button v-for="c in SWATCHES" :key="c" type="button" class="st-swatch" :class="selected.color.toLowerCase() === c.toLowerCase() && 'is-on'" :style="{ background: c }" :aria-label="`Color ${c}`" @click="selected.color = c" />
                <label class="st-swatch is-custom" title="Otro color"><input v-model="selected.color" type="color" aria-label="Otro color del texto"></label>
              </div>
            </section>

            <section v-if="selected.type === 'image'" class="st-sec">
              <h3 class="st-label">Ajuste de la imagen</h3>
              <div class="st-seg" role="radiogroup" aria-label="Ajuste">
                <button type="button" role="radio" :aria-checked="selected.fit === 'contain'" :class="selected.fit === 'contain' && 'is-on'" @click="selected.fit = 'contain'">Completa</button>
                <button type="button" role="radio" :aria-checked="selected.fit === 'cover'" :class="selected.fit === 'cover' && 'is-on'" @click="selected.fit = 'cover'">Rellenar</button>
              </div>
              <p class="st-note">Al cambiar el tamaño se conserva la proporción (mantén Mayús para deformarla).</p>
            </section>

            <section v-if="selected.type === 'shape'" class="st-sec">
              <template v-if="selected.shape !== 'line'">
                <h3 class="st-label">Relleno</h3>
                <div class="st-swatches">
                  <button type="button" class="st-swatch is-none" :class="!selected.fill && 'is-on'" aria-label="Sin relleno" title="Sin relleno" @click="selected.fill = null" />
                  <button v-for="c in SWATCHES" :key="c" type="button" class="st-swatch" :class="selected.fill?.toLowerCase() === c.toLowerCase() && 'is-on'" :style="{ background: c }" :aria-label="`Relleno ${c}`" @click="selected.fill = c" />
                  <label class="st-swatch is-custom" title="Otro color"><input type="color" :value="selected.fill ?? '#ffffff'" aria-label="Otro color de relleno" @input="selected.fill = ($event.target as HTMLInputElement).value"></label>
                </div>
              </template>
              <h3 class="st-label">{{ selected.shape === 'line' ? 'Color de la línea' : 'Borde' }}</h3>
              <div class="st-swatches">
                <button v-if="selected.shape !== 'line'" type="button" class="st-swatch is-none" :class="!selected.stroke && 'is-on'" aria-label="Sin borde" title="Sin borde" @click="selected.stroke = null" />
                <button v-for="c in SWATCHES" :key="c" type="button" class="st-swatch" :class="selected.stroke?.toLowerCase() === c.toLowerCase() && 'is-on'" :style="{ background: c }" :aria-label="`Borde ${c}`" @click="selected.stroke = c" />
                <label class="st-swatch is-custom" title="Otro color"><input type="color" :value="selected.stroke ?? '#000000'" aria-label="Otro color de borde" @input="selected.stroke = ($event.target as HTMLInputElement).value"></label>
              </div>
              <div class="st-row">
                <label class="st-num"><span>Grosor</span><input type="number" min="0" max="40" step="0.5" :value="selected.strokeWidth" @change="selected.strokeWidth = clamp(numIn($event), 0, 40)"></label>
                <label v-if="selected.shape === 'rect'" class="st-num"><span>Esquinas</span><input type="number" min="0" max="400" :value="selected.radius" @change="selected.radius = clamp(numIn($event), 0, 400)"></label>
              </div>
            </section>

            <section class="st-sec">
              <h3 class="st-label">Posición y tamaño <span class="st-unit">mm</span></h3>
              <div class="st-grid4">
                <label class="st-num"><span>X</span><input type="number" step="0.5" :value="pxToMm(selected.x)" :disabled="selected.locked" @change="setMm('x', numIn($event))"></label>
                <label class="st-num"><span>Y</span><input type="number" step="0.5" :value="pxToMm(selected.y)" :disabled="selected.locked" @change="setMm('y', numIn($event))"></label>
                <label class="st-num"><span>An.</span><input type="number" step="0.5" min="1" :value="pxToMm(selected.w)" :disabled="selected.locked" @change="setMm('w', numIn($event))"></label>
                <label class="st-num"><span>Al.</span><input type="number" step="0.5" min="1" :value="pxToMm(selected.h)" :disabled="selected.locked" @change="setMm('h', numIn($event))"></label>
              </div>
              <h3 class="st-label">Alinear en la hoja</h3>
              <div class="st-align" role="group" aria-label="Alinear en la hoja">
                <button v-for="a in ([['left', 'alignLeft', 'Izquierda'], ['centerH', 'alignCenterH', 'Centro horizontal'], ['right', 'alignRight', 'Derecha'], ['top', 'alignTop', 'Arriba'], ['middle', 'alignMiddle', 'Centro vertical'], ['bottom', 'alignBottom', 'Abajo']] as const)" :key="a[0]" type="button" class="st-icon-btn" :disabled="selected.locked" :title="a[2]" :aria-label="a[2]" @click="alignToPage(a[0])">
                  <AdminStudioIcon :name="a[1]" />
                </button>
              </div>
            </section>

            <section class="st-sec">
              <h3 class="st-label">Apariencia</h3>
              <div class="st-row">
                <label class="st-num"><span>Giro</span><input type="number" min="-180" max="180" :value="selected.rotation" @change="selected.rotation = clamp(numIn($event), -180, 180)"></label>
                <label class="st-num"><span>Opacidad</span><input type="number" min="10" max="100" step="5" :value="Math.round(selected.opacity * 100)" @change="selected.opacity = clamp(numIn($event), 10, 100) / 100"></label>
              </div>
            </section>

            <section class="st-sec st-actions">
              <button type="button" class="st-btn st-btn-ghost" @click="moveLayer(selected.id, 'top')"><AdminStudioIcon name="up" :size="16" /> Al frente</button>
              <button type="button" class="st-btn st-btn-ghost" @click="moveLayer(selected.id, 'bottom')"><AdminStudioIcon name="down" :size="16" /> Al fondo</button>
              <button type="button" class="st-btn st-btn-ghost" @click="selected.locked = !selected.locked"><AdminStudioIcon :name="selected.locked ? 'unlock' : 'lock'" :size="16" /> {{ selected.locked ? 'Desbloquear' : 'Bloquear' }}</button>
              <button type="button" class="st-btn st-btn-ghost" @click="duplicateSelected"><AdminStudioIcon name="copy" :size="16" /> Duplicar</button>
              <button type="button" class="st-btn st-btn-danger st-block" @click="removeSelected"><AdminStudioIcon name="trash" :size="16" /> Borrar elemento</button>
            </section>
          </template>

          <template v-else>
            <div class="st-insp-head"><AdminStudioIcon name="background" /><h2>Hoja</h2></div>
            <section class="st-sec">
              <dl class="st-facts">
                <div><dt>Formato</dt><dd>A4 horizontal</dd></div>
                <div><dt>Medidas</dt><dd>297 × 210 mm</dd></div>
                <div><dt>Elementos</dt><dd>{{ design.elements.length }}</dd></div>
                <div><dt>Cursos</dt><dd>{{ chosen.size }}</dd></div>
              </dl>
            </section>
            <section class="st-sec">
              <h3 class="st-label">Para empezar</h3>
              <ul class="st-tips">
                <li>Haz clic en un elemento de la hoja para editarlo.</li>
                <li>Arrástralo para moverlo: las guías magenta te ayudan a alinearlo.</li>
                <li>Usa las esquinas para cambiar su tamaño.</li>
                <li>Escribe <code v-text="chipLabel('nombre')" /> en un texto para poner el nombre de cada estudiante.</li>
              </ul>
            </section>
          </template>
        </aside>
      </div>

      <!-- Barra de estado -->
      <footer class="st-status">
        <span>A4 horizontal · 297 × 210 mm</span>
        <span v-if="selected" class="st-status-sel">{{ pxToMm(selected.w) }} × {{ pxToMm(selected.h) }} mm en {{ pxToMm(selected.x) }}, {{ pxToMm(selected.y) }}</span>
        <div class="st-zoom">
          <button type="button" class="st-icon-btn is-sm" aria-label="Alejar" title="Alejar (Ctrl + −)" @click="zoomBy(-1)"><AdminStudioIcon name="zoomOut" :size="16" /></button>
          <span class="st-zoom-val">{{ Math.round(zoom * 100) }} %</span>
          <button type="button" class="st-icon-btn is-sm" aria-label="Acercar" title="Acercar (Ctrl + +)" @click="zoomBy(1)"><AdminStudioIcon name="zoomIn" :size="16" /></button>
          <button type="button" class="st-btn st-btn-ghost is-sm" :class="zoomMode === 'fit' && 'is-on'" title="Ajustar a la pantalla (Ctrl + 0)" @click="zoomMode = 'fit'">Ajustar</button>
          <button type="button" class="st-btn st-btn-ghost is-sm" :class="zoomMode === 1 && 'is-on'" @click="zoomMode = 1">100 %</button>
        </div>
      </footer>

      <div v-if="showShortcuts" class="st-pop" role="dialog" aria-label="Atajos de teclado">
        <div class="st-pop-head">
          <h2>Atajos de teclado</h2>
          <button type="button" class="st-icon-btn is-sm" aria-label="Cerrar" @click="showShortcuts = false"><AdminStudioIcon name="close" :size="16" /></button>
        </div>
        <dl>
          <div v-for="s in SHORTCUTS" :key="s[0]"><dt><kbd>{{ s[0] }}</kbd></dt><dd>{{ s[1] }}</dd></div>
        </dl>
      </div>

      <Transition name="st-toast">
        <p v-if="toast" class="st-toast" :class="`is-${toast.tone}`" role="status">
          <AdminStudioIcon :name="toast.tone === 'ok' ? 'check' : 'close'" :size="16" />{{ toast.text }}
        </p>
      </Transition>
    </template>
  </div>
</template>

<style scoped>
.st {
  --bench: #e7eaee;
  --panel: #ffffff;
  --ink: #1c2430;
  --muted: #5b6675;
  --line: #dce1e6;
  --hover: #f2f4f7;
  --accent: #0b8bd0;
  --accent-soft: #e6f3fb;
  --guide: #e0218a;
  --danger: #b42318;
  position: fixed;
  inset: 0;
  display: grid;
  grid-template-rows: 52px minmax(0, 1fr) 36px;
  background: var(--bench);
  color: var(--ink);
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.st *::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
.st *::-webkit-scrollbar-thumb {
  background: #c9d0d8;
  border-radius: 10px;
  border: 3px solid transparent;
  background-clip: padding-box;
}
.st *::-webkit-scrollbar-thumb:hover {
  background-color: #a9b2bd;
}
.st *::-webkit-scrollbar-track {
  background: transparent;
}
.st * {
  scrollbar-width: thin;
  scrollbar-color: #c9d0d8 transparent;
}
.st :focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.st-error {
  grid-row: 1 / -1;
  display: grid;
  place-content: center;
  gap: 12px;
  text-align: center;
}

/* Barra superior */
.st-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  background: var(--panel);
  border-bottom: 1px solid var(--line);
}
.st-title {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}
.st-name {
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 5px 8px;
  background: transparent;
  min-width: 120px;
  max-width: 420px;
  width: 100%;
}
.st-name:hover {
  border-color: var(--line);
}
.st-name:focus {
  border-color: var(--accent);
  outline: none;
  background: #fff;
}
.st-state {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  white-space: nowrap;
}
.st-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3a9b5c;
}
.st-state.is-dirty .st-dot {
  background: #d08700;
}
.st-top-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.st-sep {
  width: 1px;
  height: 22px;
  background: var(--line);
  margin: 0 6px;
}

/* Botones */
.st-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--ink);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
}
.st-btn:hover:not(:disabled) {
  background: var(--hover);
}
.st-btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.st-btn-primary {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
}
.st-btn-primary:hover:not(:disabled) {
  background: #2c3746;
}
.st-btn-ghost {
  border-color: transparent;
  background: transparent;
}
.st-btn-ghost.is-on {
  background: var(--accent-soft);
  color: #075d8c;
}
.st-btn-danger {
  color: var(--danger);
  border-color: #f2c5c0;
}
.st-btn-danger:hover:not(:disabled) {
  background: #fdf0ee;
}
.st-btn.is-sm {
  height: 26px;
  padding: 0 8px;
  font-weight: 500;
}
.st-block {
  width: 100%;
}
.st-icon-btn {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}
.st-icon-btn:hover:not(:disabled) {
  background: var(--hover);
}
.st-icon-btn:disabled {
  opacity: 0.35;
  cursor: default;
}
.st-icon-btn.is-sm {
  width: 26px;
  height: 26px;
}
.st-link {
  border: 0;
  background: none;
  padding: 0;
  color: #075d8c;
  font: inherit;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.st-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 8px;
  cursor: pointer;
  user-select: none;
  color: var(--muted);
}
.st-switch input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.st-switch-track {
  width: 30px;
  height: 18px;
  border-radius: 9px;
  background: #c5ccd4;
  position: relative;
  transition: background 0.15s;
}
.st-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s;
}
.st-switch input:checked + .st-switch-track {
  background: var(--accent);
}
.st-switch input:checked + .st-switch-track .st-switch-thumb {
  transform: translateX(12px);
}
.st-switch input:focus-visible + .st-switch-track {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Cuerpo */
.st-body {
  display: grid;
  grid-template-columns: 64px 264px minmax(0, 1fr) 288px;
  min-height: 0;
}
.st-rail {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 6px;
  background: var(--panel);
  border-right: 1px solid var(--line);
}
.st-rail-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 2px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.st-rail-btn:hover {
  background: var(--hover);
  color: var(--ink);
}
.st-rail-btn.is-active {
  background: var(--accent-soft);
  color: #075d8c;
  font-weight: 600;
}
.st-panel,
.st-inspector {
  background: var(--panel);
  overflow-y: auto;
  padding: 14px 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.st-panel {
  border-right: 1px solid var(--line);
}
.st-inspector {
  border-left: 1px solid var(--line);
  padding-top: 0;
  gap: 0;
}
.st-h {
  font-size: 13px;
  font-weight: 650;
  margin: 8px 0 0;
  display: flex;
  align-items: center;
  gap: 6px;
}
.st-h:first-child {
  margin-top: 0;
}
.st-count {
  font-weight: 500;
  color: var(--muted);
  background: var(--hover);
  border-radius: 10px;
  padding: 0 7px;
  font-size: 12px;
}
.st-note {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.st-empty {
  margin: 0;
  color: var(--muted);
  padding: 14px;
  border: 1px dashed var(--line);
  border-radius: 8px;
  text-align: center;
}

/* Elementos */
.st-presets {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-preset {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--panel);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
}
.st-preset:hover {
  border-color: var(--accent);
  background: #fbfdff;
}
.st-preset-name {
  font-size: 14px;
  font-weight: 600;
}
.st-preset-name.is-serif {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 17px;
}
.st-preset-name.is-script {
  font-family: 'Great Vibes', cursive;
  font-size: 22px;
  font-weight: 400;
  line-height: 1.1;
}
.st-preset-hint {
  color: var(--muted);
  font-size: 11.5px;
}
.st-shape-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.st-shape {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 6px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--panel);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}
.st-shape:hover {
  border-color: var(--accent);
}
.st-shape-swatch {
  display: block;
  width: 40px;
  height: 28px;
  background: #e3e7ec;
}
.st-shape-swatch.is-círculo {
  width: 30px;
  height: 30px;
  border-radius: 50%;
}
.st-shape-swatch.is-línea {
  height: 2px;
  margin: 13px 0;
  background: var(--ink);
}
.st-shape-swatch.is-marco {
  background: transparent;
  border: 3px solid #14532d;
}
.st-shape-swatch.is-sello {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: transparent;
  border: 3px solid #b8860b;
}
.st-shape-swatch.is-firma {
  height: 14px;
  background: transparent;
  border-bottom: 2px solid var(--ink);
}

/* Imágenes */
.st-seg {
  display: flex;
  background: var(--hover);
  border-radius: 7px;
  padding: 2px;
  gap: 2px;
}
.st-seg button {
  flex: 1;
  height: 28px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  display: inline-grid;
  place-items: center;
}
.st-seg button.is-on {
  background: #fff;
  color: var(--ink);
  font-weight: 600;
  box-shadow: 0 1px 2px rgb(28 36 48 / 0.12);
}
.st-seg.is-icons {
  flex: 0 0 auto;
}
.st-seg.is-icons button {
  width: 30px;
  flex: 0 0 auto;
  font-size: 13px;
}
.st-drop {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 18px 12px;
  border: 1.5px dashed #b9c2cc;
  border-radius: 10px;
  color: var(--muted);
  text-align: center;
  cursor: pointer;
}
.st-drop strong {
  color: var(--ink);
  font-weight: 600;
}
.st-drop span {
  font-size: 12px;
}
.st-drop:hover,
.st-drop.is-over {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.st-drop.is-busy {
  opacity: 0.6;
  pointer-events: none;
}
.st-assets {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.st-asset {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.st-asset-thumb {
  height: 78px;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 6px;
  cursor: pointer;
  background: repeating-conic-gradient(#eef1f4 0% 25%, #fff 0% 50%) 50% / 12px 12px;
}
.st-asset-thumb:hover {
  border-color: var(--accent);
}
.st-asset-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.st-asset figcaption {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.st-asset-name {
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-asset-meta {
  color: var(--muted);
  font-size: 11.5px;
}
.st-asset-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

/* Fondo */
.st-swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.st-swatch {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid #c9d0d8;
  cursor: pointer;
  position: relative;
  padding: 0;
}
.st-swatch.is-on {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--accent);
}
.st-swatch.is-none {
  background: linear-gradient(to top right, #fff calc(50% - 1px), #d92d20 calc(50% - 1px), #d92d20 calc(50% + 1px), #fff calc(50% + 1px));
}
.st-swatch.is-custom {
  background: conic-gradient(#e0218a, #f59e0b, #22c55e, #0b8bd0, #7c3aed, #e0218a);
  overflow: hidden;
}
.st-swatch.is-custom input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.st-bg-preview {
  width: 100%;
  border-radius: 6px;
  border: 1px solid var(--line);
  aspect-ratio: 297 / 210;
  object-fit: cover;
}

/* Capas */
.st-layers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.st-layer {
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: 6px;
  padding-right: 2px;
}
.st-layer:hover {
  background: var(--hover);
}
.st-layer.is-sel {
  background: var(--accent-soft);
}
.st-layer.is-hidden .st-layer-main {
  opacity: 0.5;
}
.st-layer-main {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  padding: 7px 8px;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.st-layer-main span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Cursos */
.st-input {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 7px 9px;
  font: inherit;
  color: var(--ink);
  background: #fff;
}
.st-input:focus {
  border-color: var(--accent);
  outline: none;
  box-shadow: 0 0 0 3px var(--accent-soft);
}
textarea.st-input {
  resize: vertical;
  min-height: 64px;
}
.st-courses {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  overflow-y: auto;
  min-height: 120px;
}
.st-course {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 7px 8px;
  border-radius: 6px;
  cursor: pointer;
}
.st-course:hover {
  background: var(--hover);
}
.st-course input {
  margin-top: 2px;
  accent-color: var(--accent);
}
.st-course-title {
  display: block;
  font-weight: 600;
}
.st-course-meta {
  display: block;
  color: var(--muted);
  font-size: 12px;
}

/* Mesa de trabajo */
.st-stage {
  overflow: auto;
  display: grid;
  place-items: center;
  background-color: var(--bench);
  background-image: radial-gradient(rgb(28 36 48 / 0.09) 1px, transparent 1px);
  background-size: 16px 16px;
}
.st-sheet {
  position: relative;
  flex-shrink: 0;
}
.st-page {
  position: absolute;
  left: 56px;
  top: 56px;
  box-shadow:
    0 1px 2px rgb(28 36 48 / 0.14),
    0 14px 34px rgb(28 36 48 / 0.16);
  background: #fff;
}
.st-ruler {
  position: absolute;
  color: #7a8491;
  font-size: 10px;
}
.st-ruler-x {
  left: 56px;
  top: 30px;
  height: 14px;
  border-bottom: 1px solid #b9c2cc;
}
.st-ruler-y {
  top: 56px;
  left: 30px;
  width: 14px;
  border-right: 1px solid #b9c2cc;
}
.st-tick {
  position: absolute;
  background: #a3adb9;
}
.st-ruler-x .st-tick {
  bottom: 0;
  width: 1px;
  height: 4px;
}
.st-ruler-x .st-tick.is-major {
  height: 8px;
}
.st-ruler-y .st-tick {
  right: 0;
  height: 1px;
  width: 4px;
}
.st-ruler-y .st-tick.is-major {
  width: 8px;
}
.st-tick i {
  position: absolute;
  font-style: normal;
  white-space: nowrap;
}
.st-ruler-x .st-tick i {
  bottom: 9px;
  left: 3px;
}
.st-ruler-y .st-tick i {
  right: 10px;
  top: -6px;
}
/* Marcas de corte en las esquinas de la hoja. */
.st-crop {
  position: absolute;
  width: 18px;
  height: 18px;
  pointer-events: none;
}
.st-crop::before,
.st-crop::after {
  content: '';
  position: absolute;
  background: #6b7684;
}
.st-crop::before {
  width: 12px;
  height: 1px;
}
.st-crop::after {
  width: 1px;
  height: 12px;
}
.st-crop.is-tl {
  left: 34px;
  top: 34px;
}
.st-crop.is-tl::before { left: 0; bottom: 0; }
.st-crop.is-tl::after { right: 0; top: 0; }
.st-crop.is-tr {
  left: calc(56px + var(--pw) + 4px);
  top: 34px;
}
.st-crop.is-tr::before { right: 0; bottom: 0; }
.st-crop.is-tr::after { left: 0; top: 0; }
.st-crop.is-bl {
  left: 34px;
  top: calc(56px + var(--ph) + 4px);
}
.st-crop.is-bl::before { left: 0; top: 0; }
.st-crop.is-bl::after { right: 0; bottom: 0; }
.st-crop.is-br {
  left: calc(56px + var(--pw) + 4px);
  top: calc(56px + var(--ph) + 4px);
}
.st-crop.is-br::before { right: 0; top: 0; }
.st-crop.is-br::after { left: 0; bottom: 0; }

/* Inspector */
.st-insp-head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 48px;
  border-bottom: 1px solid var(--line);
  margin: 0 -16px;
  padding: 0 16px;
  position: sticky;
  top: 0;
  background: var(--panel);
  z-index: 1;
}
.st-insp-head h2 {
  font-size: 14px;
  font-weight: 650;
  margin: 0;
  flex: 1;
}
.st-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--muted);
  background: var(--hover);
  border-radius: 10px;
  padding: 2px 8px;
}
.st-sec {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.st-sec:last-child {
  border-bottom: 0;
}
.st-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted);
  margin: 4px 0 0;
  display: flex;
  justify-content: space-between;
}
.st-label:first-child {
  margin-top: 0;
}
.st-unit {
  font-weight: 500;
}
.st-row {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  flex-wrap: wrap;
}
.st-row > .st-num {
  flex: 1;
}
.st-grid4 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.st-num {
  display: flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
  min-width: 0;
}
.st-num:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.st-num span {
  padding: 0 8px;
  color: var(--muted);
  font-size: 11.5px;
  white-space: nowrap;
  border-right: 1px solid var(--line);
  background: #fafbfc;
  align-self: stretch;
  display: flex;
  align-items: center;
}
.st-num input {
  border: 0;
  outline: none;
  width: 100%;
  min-width: 48px;
  padding: 6px 8px;
  font: inherit;
  color: var(--ink);
  background: transparent;
}
.st-num input:disabled {
  color: var(--muted);
}
.st-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.st-chip {
  border: 1px solid #c8e2f2;
  background: var(--accent-soft);
  color: #075d8c;
  border-radius: 5px;
  padding: 2px 6px;
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.st-chip:hover {
  border-color: var(--accent);
}
.st-align {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 2px;
}
.st-align .st-icon-btn {
  width: 100%;
  height: 30px;
}
.st-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.st-actions .st-btn-ghost {
  border-color: var(--line);
  font-weight: 500;
  justify-content: flex-start;
}
.st-actions .st-block {
  grid-column: 1 / -1;
}
.st-facts {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.st-facts dt {
  color: var(--muted);
  font-size: 11.5px;
}
.st-facts dd {
  margin: 0;
  font-weight: 600;
}
.st-tips {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--ink);
}
.st-tips code {
  background: var(--accent-soft);
  color: #075d8c;
  border-radius: 4px;
  padding: 0 4px;
}

/* Barra de estado */
.st-status {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 12px;
  background: var(--panel);
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 12px;
}
.st-status-sel {
  color: var(--ink);
}
.st-zoom {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 2px;
}
.st-zoom-val {
  min-width: 46px;
  text-align: center;
  color: var(--ink);
}

/* Atajos y avisos */
.st-pop {
  position: fixed;
  top: 60px;
  right: 300px;
  width: 320px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 16px 40px rgb(28 36 48 / 0.18);
  padding: 12px 16px 16px;
  z-index: 10;
}
.st-pop-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.st-pop h2 {
  font-size: 14px;
  margin: 0;
}
.st-pop dl {
  margin: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-pop dl div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.st-pop dd {
  margin: 0;
  color: var(--muted);
  text-align: right;
}
.st-pop kbd {
  font: inherit;
  font-size: 11.5px;
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: 4px;
  padding: 1px 5px;
  background: #fafbfc;
  white-space: nowrap;
}
.st-toast {
  position: fixed;
  left: 50%;
  bottom: 52px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 9px 14px;
  border-radius: 8px;
  background: var(--ink);
  color: #fff;
  box-shadow: 0 10px 30px rgb(28 36 48 / 0.25);
  z-index: 20;
  max-width: min(560px, 90vw);
}
.st-toast.is-error {
  background: var(--danger);
}
.st-toast-enter-active,
.st-toast-leave-active {
  transition: opacity 0.18s, transform 0.18s;
}
.st-toast-enter-from,
.st-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 6px);
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 1180px) {
  .st-body {
    grid-template-columns: 64px 230px minmax(0, 1fr) 260px;
  }
}
@media (max-width: 960px) {
  .st {
    position: static;
    min-height: 100vh;
    grid-template-rows: auto auto auto;
  }
  .st-top {
    flex-wrap: wrap;
    padding: 8px 12px;
  }
  .st-body {
    grid-template-columns: 1fr;
  }
  .st-rail {
    flex-direction: row;
    overflow-x: auto;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
  .st-stage {
    min-height: 60vh;
  }
  .st-pop {
    right: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .st-switch-track,
  .st-switch-thumb,
  .st-toast-enter-active,
  .st-toast-leave-active {
    transition: none;
  }
}
</style>
