<script setup lang="ts">
import type { Widget } from '#shared/utils/widgets'

/**
 * Ejercicio interactivo: recta numérica, fracción con figura o gráfica de barras.
 * - interactive = true: el estudiante responde manipulando la figura (emite un número).
 * - interactive = false: la figura solo se muestra como apoyo de la pregunta.
 * Todo se puede usar con teclado (flechas, Inicio/Fin, Enter/Espacio) y con el dedo.
 */
const props = defineProps<{ widget: Widget; interactive: boolean; disabled?: boolean; correctValue?: number | null; labelledby?: string }>()
const value = defineModel<number | null>({ default: null })
const live = ref('')

/** Ancho del dibujo = ancho real del recuadro (máx. 600): el texto conserva su tamaño en celulares. */
const W = ref(600)
const PAD = 30
const figureEl = ref<HTMLElement>()
let observer: ResizeObserver | undefined
onMounted(() => {
  if (!figureEl.value || typeof ResizeObserver === 'undefined') return
  observer = new ResizeObserver(([entry]) => {
    W.value = Math.round(Math.min(600, Math.max(280, entry!.contentRect.width)))
  })
  observer.observe(figureEl.value)
})
onBeforeUnmount(() => observer?.disconnect())

// ───────── Recta numérica ─────────
const line = computed(() => (props.widget.kind === 'number_line' ? props.widget : null))
const linePositions = computed(() => {
  const l = line.value
  if (!l) return []
  const n = Math.round((l.max - l.min) / l.step)
  return Array.from({ length: n + 1 }, (_, i) => ({ i, v: Math.round((l.min + i * l.step) * 1e9) / 1e9 }))
})
const xOf = (v: number) => {
  const l = line.value!
  return PAD + ((v - l.min) / (l.max - l.min)) * (W.value - 2 * PAD)
}
const lineLabel = (v: number) => numberLabel(v, line.value!.step, line.value!.fractions)
const lineShown = computed(() => (props.interactive ? value.value : (line.value?.point ?? null)))

function setLine(v: number) {
  const l = line.value!
  const clamped = Math.min(l.max, Math.max(l.min, v))
  const snapped = Math.round((l.min + Math.round((clamped - l.min) / l.step) * l.step) * 1e9) / 1e9
  if (snapped !== value.value) {
    value.value = snapped
    live.value = `Punto en ${lineLabel(snapped)}`
  }
}

// ───────── Arrastre común (recta y barra) ─────────
const svgEl = ref<SVGSVGElement>()
const dragging = ref(false)
function svgPoint(e: PointerEvent) {
  const r = svgEl.value!.getBoundingClientRect()
  const vb = svgEl.value!.viewBox.baseVal
  return { x: ((e.clientX - r.left) / r.width) * vb.width, y: ((e.clientY - r.top) / r.height) * vb.height }
}
function onPointer(e: PointerEvent) {
  if (!props.interactive || props.disabled) return
  if (e.type === 'pointerdown') {
    dragging.value = true
    ;(e.currentTarget as Element).setPointerCapture?.(e.pointerId)
  } else if (!dragging.value) return
  const p = svgPoint(e)
  if (line.value) {
    const l = line.value
    setLine(l.min + ((p.x - PAD) / (W.value - 2 * PAD)) * (l.max - l.min))
  } else if (chart.value) {
    setBar(((CH_BOTTOM - p.y) / (CH_BOTTOM - CH_TOP)) * chart.value.max)
  }
}
const endDrag = () => (dragging.value = false)

// ───────── Fracción con figura ─────────
const frac = computed(() => (props.widget.kind === 'fraction' ? props.widget : null))
const shaded = ref<boolean[]>(Array.from({ length: frac.value?.parts ?? 0 }, (_, i) => !props.interactive && i < (frac.value?.shaded ?? 0)))
function togglePart(i: number) {
  if (!props.interactive || props.disabled) return
  shaded.value[i] = !shaded.value[i]
  const n = shaded.value.filter(Boolean).length
  value.value = n
  live.value = `${n} de ${frac.value!.parts} partes sombreadas`
}
/** Columnas de la cuadrícula: el divisor de «parts» más cercano a su raíz. */
const gridCols = computed(() => {
  const p = frac.value?.parts ?? 1
  let best = p
  for (let c = 1; c <= p; c++) if (p % c === 0 && Math.abs(c - Math.sqrt(p)) < Math.abs(best - Math.sqrt(p))) best = c
  return Math.max(best, p / best)
})
const CX = 110
const R = 100
function slicePath(i: number, n: number) {
  if (n === 1) return `M ${CX} ${CX - R} A ${R} ${R} 0 1 1 ${CX - 0.01} ${CX - R} Z`
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2
  const a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2
  const large = a1 - a0 > Math.PI ? 1 : 0
  return `M ${CX} ${CX} L ${CX + R * Math.cos(a0)} ${CX + R * Math.sin(a0)} A ${R} ${R} 0 ${large} 1 ${CX + R * Math.cos(a1)} ${CX + R * Math.sin(a1)} Z`
}
const shadedCount = computed(() => shaded.value.filter(Boolean).length)

// ───────── Gráfica de barras ─────────
const chart = computed(() => (props.widget.kind === 'bar_chart' ? props.widget : null))
const CH_TOP = 20
const CH_BOTTOM = 230
const CH_LEFT = 50
const barSlot = computed(() => (W.value - CH_LEFT - 10) / (chart.value?.bars.length ?? 1))
/** Letra de las categorías: más pequeña si las barras quedan angostas. */
const barFont = computed(() => (barSlot.value < 85 ? 11 : 14))
const yOf = (v: number) => CH_BOTTOM - (v / chart.value!.max) * (CH_BOTTOM - CH_TOP)
const gridLines = computed(() => {
  const c = chart.value
  if (!c) return []
  const count = Math.round(c.max / c.step)
  const every = Math.max(1, Math.ceil(count / 10))
  return Array.from({ length: Math.floor(count / every) + 1 }, (_, i) => Math.round(i * every * c.step * 1e9) / 1e9)
})
const barValue = (i: number) => (i === chart.value?.ask && props.interactive ? (value.value ?? 0) : (chart.value?.bars[i]?.value ?? 0))
function setBar(v: number) {
  const c = chart.value!
  const snapped = Math.round(Math.min(c.max, Math.max(0, Math.round(v / c.step) * c.step)) * 1e9) / 1e9
  if (snapped !== value.value) {
    value.value = snapped
    live.value = `${c.bars[c.ask!]!.label}: ${numberLabel(snapped, c.step, false)}${c.unit ? ` ${c.unit}` : ''}`
  }
}

// ───────── Teclado (control deslizante de recta o barra) ─────────
function onKey(e: KeyboardEvent) {
  if (props.disabled) return
  const l = line.value
  const c = chart.value
  const step = l ? l.step : c!.step
  const lo = l ? l.min : 0
  const hi = l ? l.max : c!.max
  const cur = value.value ?? (l ? null : 0)
  const set = (v: number) => (l ? setLine(v) : setBar(v))
  const up = l ? ['ArrowRight', 'ArrowUp'] : ['ArrowUp', 'ArrowRight']
  const down = l ? ['ArrowLeft', 'ArrowDown'] : ['ArrowDown', 'ArrowLeft']
  if (up.includes(e.key)) set(cur === null ? lo : cur + step)
  else if (down.includes(e.key)) set(cur === null ? lo : cur - step)
  else if (e.key === 'Home') set(lo)
  else if (e.key === 'End') set(hi)
  else if (e.key === 'PageUp') set((cur ?? lo) + step * 5)
  else if (e.key === 'PageDown') set((cur ?? lo) - step * 5)
  else return
  e.preventDefault()
}
const nudge = (dir: 1 | -1) => {
  const c = chart.value
  if (c) setBar((value.value ?? 0) + dir * c.step)
  else if (line.value) setLine(value.value === null ? line.value.min : value.value + dir * line.value.step)
}
</script>

<template>
  <figure ref="figureEl" class="flex flex-col gap-2 rounded border-2 border-border bg-surface-2 p-3" :class="interactive && !disabled && 'border-accent/50'">
    <!-- Recta numérica -->
    <template v-if="line">
      <svg ref="svgEl" :viewBox="`0 0 ${W} 90`" class="w-full touch-none select-none" :class="interactive && !disabled && 'cursor-pointer'" aria-hidden="true"
        @pointerdown="onPointer" @pointermove="onPointer" @pointerup="endDrag" @pointercancel="endDrag">
        <line :x1="PAD - 12" :x2="W - PAD + 12" y1="40" y2="40" stroke="var(--color-text)" stroke-width="3" />
        <g v-for="p in linePositions" :key="p.i">
          <line :x1="xOf(p.v)" :x2="xOf(p.v)" :y1="p.i % line.labelEvery === 0 ? 30 : 34" :y2="p.i % line.labelEvery === 0 ? 50 : 46" stroke="var(--color-text)" stroke-width="2" />
          <text v-if="p.i % line.labelEvery === 0" :x="xOf(p.v)" y="72" text-anchor="middle" fill="var(--color-muted)" font-size="15">{{ lineLabel(p.v) }}</text>
        </g>
        <circle v-if="correctValue !== undefined && correctValue !== null" :cx="xOf(correctValue)" cy="40" r="13" fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-dasharray="4 3" />
        <g v-if="lineShown !== null">
          <circle :cx="xOf(lineShown)" cy="40" r="9" :fill="interactive ? 'var(--color-warning)' : 'var(--color-info)'" stroke="var(--color-bg)" stroke-width="2" />
          <text v-if="interactive" :x="xOf(lineShown)" y="18" text-anchor="middle" fill="var(--color-warning)" font-size="15" font-weight="700">{{ lineLabel(lineShown) }}</text>
        </g>
      </svg>
      <div v-if="interactive" class="flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled" aria-label="Mover el punto a la izquierda" @click="nudge(-1)">←</button>
        <div
          role="slider" :tabindex="disabled ? -1 : 0" :aria-labelledby="labelledby" :aria-disabled="disabled"
          :aria-valuemin="line.min" :aria-valuemax="line.max" :aria-valuenow="value ?? undefined"
          :aria-valuetext="value === null ? 'Sin ubicar' : lineLabel(value)"
          class="min-h-10 flex-1 rounded border-2 border-dashed border-border px-3 py-2 text-center text-sm focus:border-accent"
          @keydown="onKey"
        >
          {{ value === null ? 'Toca la recta o usa las flechas para ubicar el punto' : `Tu punto: ${lineLabel(value)}` }}
        </div>
        <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled" aria-label="Mover el punto a la derecha" @click="nudge(1)">→</button>
      </div>
      <figcaption v-else-if="line.point !== undefined" class="sr-only">Recta numérica de {{ lineLabel(line.min) }} a {{ lineLabel(line.max) }} con un punto marcado.</figcaption>
    </template>

    <!-- Fracción con figura -->
    <template v-else-if="frac">
      <div class="flex flex-wrap items-center justify-center gap-4">
        <svg v-if="frac.shape === 'circle'" viewBox="0 0 220 220" class="w-48 max-w-full" role="group" :aria-label="interactive ? `Círculo dividido en ${frac.parts} partes iguales` : `Círculo con ${frac.shaded} de ${frac.parts} partes sombreadas`">
          <path
            v-for="(_, i) in frac.parts" :key="i" :d="slicePath(i, frac.parts)"
            :fill="shaded[i] ? 'var(--color-accent)' : 'var(--color-bg)'" stroke="var(--color-text)" stroke-width="2"
            :role="interactive ? 'button' : undefined" :tabindex="interactive && !disabled ? 0 : undefined"
            :aria-pressed="interactive ? !!shaded[i] : undefined" :aria-label="interactive ? `Parte ${i + 1}` : undefined"
            :class="interactive && !disabled && 'cursor-pointer hover:opacity-80 focus:outline-none focus-visible:stroke-[var(--color-focus)] focus-visible:[stroke-width:5]'"
            @click="togglePart(i)" @keydown.enter.space.prevent="togglePart(i)"
          />
        </svg>
        <div
          v-else class="grid w-full max-w-md gap-1" :style="{ gridTemplateColumns: `repeat(${frac.shape === 'bar' ? frac.parts : gridCols}, minmax(0, 1fr))` }"
          role="group" :aria-label="interactive ? `Figura dividida en ${frac.parts} partes iguales` : `Figura con ${frac.shaded} de ${frac.parts} partes sombreadas`"
        >
          <component
            :is="interactive ? 'button' : 'span'" v-for="(_, i) in frac.parts" :key="i" :type="interactive ? 'button' : undefined"
            :disabled="interactive ? disabled : undefined" :aria-pressed="interactive ? !!shaded[i] : undefined" :aria-label="interactive ? `Parte ${i + 1}` : undefined"
            class="border-2 border-text" :class="[frac.shape === 'bar' ? 'h-14' : 'aspect-square', shaded[i] ? 'bg-accent' : 'bg-bg', interactive && !disabled && 'cursor-pointer hover:opacity-80']"
            @click="togglePart(i)"
          />
        </div>
        <p v-if="interactive" class="text-sm" aria-hidden="true">
          Sombreaste <strong class="text-accent">{{ shadedCount }}</strong> de {{ frac.parts }} partes
        </p>
      </div>
      <p v-if="interactive" class="text-xs text-muted">Toca una parte para sombrearla o quitarle el color.</p>
    </template>

    <!-- Gráfica de barras -->
    <template v-else-if="chart">
      <p v-if="chart.title" class="text-center text-sm font-bold">{{ chart.title }}</p>
      <svg ref="svgEl" :viewBox="`0 0 ${W} 265`" class="w-full touch-none select-none" aria-hidden="true"
        @pointerdown="onPointer" @pointermove="onPointer" @pointerup="endDrag" @pointercancel="endDrag">
        <g v-for="g in gridLines" :key="g">
          <line :x1="CH_LEFT" :x2="W - 10" :y1="yOf(g)" :y2="yOf(g)" stroke="var(--color-border)" stroke-width="1" />
          <text :x="CH_LEFT - 8" :y="yOf(g) + 5" text-anchor="end" fill="var(--color-muted)" font-size="13">{{ numberLabel(g, chart.step, false) }}</text>
        </g>
        <line :x1="CH_LEFT" :x2="CH_LEFT" :y1="CH_TOP" :y2="CH_BOTTOM" stroke="var(--color-text)" stroke-width="2" />
        <line :x1="CH_LEFT" :x2="W - 10" :y1="CH_BOTTOM" :y2="CH_BOTTOM" stroke="var(--color-text)" stroke-width="2" />
        <g v-for="(b, i) in chart.bars" :key="i">
          <rect
            :x="CH_LEFT + i * barSlot + barSlot * 0.2" :width="barSlot * 0.6" :y="yOf(barValue(i))" :height="CH_BOTTOM - yOf(barValue(i))"
            :fill="i === chart.ask && interactive ? 'var(--color-warning)' : 'var(--color-info)'"
            :stroke="i === chart.ask && interactive ? 'var(--color-warning)' : 'none'" stroke-dasharray="5 3" stroke-width="2"
            :fill-opacity="i === chart.ask && interactive && value === null ? 0.15 : 1"
            :class="i === chart.ask && interactive && !disabled && 'cursor-ns-resize'"
          />
          <text :x="CH_LEFT + (i + 0.5) * barSlot" :y="CH_BOTTOM + 20" text-anchor="middle" fill="var(--color-text)" :font-size="barFont">{{ b.label }}</text>
          <text :x="CH_LEFT + (i + 0.5) * barSlot" :y="yOf(barValue(i)) - 6" text-anchor="middle" fill="var(--color-text)" font-size="13" font-weight="700">
            {{ i === chart.ask && interactive ? (value === null ? '?' : numberLabel(value, chart.step, false)) : numberLabel(barValue(i), chart.step, false) }}
          </text>
        </g>
        <line
          v-if="chart.ask !== undefined && correctValue !== undefined && correctValue !== null"
          :x1="CH_LEFT + chart.ask * barSlot + barSlot * 0.1" :x2="CH_LEFT + (chart.ask + 0.9) * barSlot" :y1="yOf(correctValue)" :y2="yOf(correctValue)"
          stroke="var(--color-accent)" stroke-width="3" stroke-dasharray="6 4"
        />
      </svg>
      <div v-if="interactive && chart.ask !== undefined" class="flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled" :aria-label="`Bajar la barra ${chart.bars[chart.ask]!.label}`" @click="nudge(-1)">−</button>
        <div
          role="slider" :tabindex="disabled ? -1 : 0" :aria-labelledby="labelledby" :aria-disabled="disabled"
          aria-valuemin="0" :aria-valuemax="chart.max" :aria-valuenow="value ?? 0"
          :aria-valuetext="`${chart.bars[chart.ask]!.label}: ${value === null ? 'sin construir' : numberLabel(value, chart.step, false)}`"
          class="min-h-10 flex-1 rounded border-2 border-dashed border-border px-3 py-2 text-center text-sm focus:border-accent"
          @keydown="onKey"
        >
          Barra «{{ chart.bars[chart.ask]!.label }}»: {{ value === null ? 'arrástrala o usa las flechas' : `${numberLabel(value, chart.step, false)}${chart.unit ? ` ${chart.unit}` : ''}` }}
        </div>
        <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled" :aria-label="`Subir la barra ${chart.bars[chart.ask]!.label}`" @click="nudge(1)">+</button>
      </div>
      <!-- Tabla equivalente para lectores de pantalla -->
      <table class="sr-only">
        <caption>{{ chart.title ?? 'Gráfica de barras' }}</caption>
        <thead>
          <tr><th scope="col">Categoría</th><th scope="col">Valor{{ chart.unit ? ` (${chart.unit})` : '' }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="(b, i) in chart.bars" :key="i"><th scope="row">{{ b.label }}</th><td>{{ i === chart.ask && interactive ? 'la construyes tú' : b.value }}</td></tr>
        </tbody>
      </table>
    </template>
    <p class="sr-only" aria-live="polite">{{ live }}</p>
  </figure>
</template>
