<script setup lang="ts">
/**
 * Dibuja un diseño de certificado (lienzo A4 horizontal de 1123 × 794 px) escalado al ancho disponible.
 * Lo usan el editor de la administración (modo interactivo) y la página pública del certificado.
 * Los textos se muestran como texto plano (nunca como HTML).
 */
const props = defineProps<{
  design: CertDesign
  data: Partial<CertData>
  /** Modo editor: los elementos se pueden seleccionar, mover y cambiar de tamaño. */
  interactive?: boolean
  selectedId?: string | null
  /** Ancho fijo en px (si no se da, ocupa el ancho del contenedor). */
  width?: number
  /** Guías de alineación que se muestran mientras se arrastra (en px del lienzo). */
  guides?: { x: number[]; y: number[] }
}>()
const emit = defineEmits<{
  select: [id: string | null]
  'drag-start': [id: string, e: PointerEvent, mode: 'move' | ResizeCorner]
  scale: [scale: number]
}>()

const wrap = ref<HTMLElement>()
const measured = ref(props.width ?? CERT_W)
const scale = computed(() => (props.width ?? measured.value) / CERT_W)
watch(scale, (s) => emit('scale', s), { immediate: true })
let ro: ResizeObserver | undefined
onMounted(() => {
  if (props.width || !wrap.value) return
  ro = new ResizeObserver(([e]) => (measured.value = e!.contentRect.width || CERT_W))
  ro.observe(wrap.value)
})
onBeforeUnmount(() => ro?.disconnect())

/** Los elementos ocultos no se dibujan (ni en el editor ni en el certificado). */
const visible = computed(() => props.design.elements.filter((e) => !e.hidden))
/** Medidas de la interfaz del editor que no cambian con el zoom (px en pantalla → px del lienzo). */
const ui = (px: number) => `${px / scale.value}px`
const corners: ResizeCorner[] = ['nw', 'ne', 'sw', 'se']
const assetUrl = (id: string) => `/api/certificate-assets/${id}`

function boxStyle(el: CertElement) {
  return {
    left: `${el.x}px`,
    top: `${el.y}px`,
    width: `${el.w}px`,
    height: `${el.h}px`,
    opacity: el.opacity,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
  }
}
function textStyle(el: CertText) {
  return {
    fontFamily: certFontCss(el.font),
    fontSize: `${el.size}px`,
    fontWeight: el.bold ? 700 : 400,
    fontStyle: el.italic ? 'italic' : 'normal',
    color: el.color,
    textAlign: el.align,
    justifyContent: el.align === 'left' ? 'flex-start' : el.align === 'right' ? 'flex-end' : 'center',
    textTransform: el.uppercase ? ('uppercase' as const) : undefined,
    letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : undefined,
  }
}
function shapeStyle(el: CertShape) {
  if (el.shape === 'line') {
    return { background: el.stroke ?? '#000', height: `${Math.max(1, el.strokeWidth)}px`, top: '50%', transform: 'translateY(-50%)', position: 'absolute' as const, left: 0, right: 0 }
  }
  return {
    position: 'absolute' as const,
    inset: 0,
    background: el.fill ?? 'transparent',
    border: el.stroke && el.strokeWidth ? `${el.strokeWidth}px solid ${el.stroke}` : undefined,
    borderRadius: el.shape === 'ellipse' ? '50%' : `${el.radius}px`,
  }
}

function down(el: CertElement, e: PointerEvent, mode: 'move' | ResizeCorner = 'move') {
  if (!props.interactive) return
  e.stopPropagation()
  emit('select', el.id)
  // Los elementos bloqueados se pueden elegir (para editarlos) pero no mover.
  if (!el.locked) emit('drag-start', el.id, e, mode)
}
</script>

<template>
  <div ref="wrap" class="cc-wrap" :style="{ width: width ? `${width}px` : '100%', height: `${CERT_H * scale}px` }">
    <div
      class="cc-page"
      :class="interactive && 'is-interactive'"
      :style="{
        transform: `scale(${scale})`,
        background: design.background,
        backgroundImage: design.backgroundAssetId ? `url(${assetUrl(design.backgroundAssetId)})` : undefined,
        '--ui-1': ui(1),
        '--ui-2': ui(2),
      }"
      @pointerdown.self="interactive && emit('select', null)"
    >
      <div
        v-for="el in visible"
        :key="el.id"
        class="cc-el"
        :class="[`cc-${el.type}`, interactive && selectedId === el.id && 'is-selected', el.locked && 'is-locked']"
        :style="boxStyle(el)"
        @pointerdown="down(el, $event)"
      >
        <div v-if="el.type === 'text'" class="cc-text" :style="textStyle(el)">{{ fillPlaceholders(el.text, data) }}</div>
        <img v-else-if="el.type === 'image'" :src="assetUrl(el.assetId)" alt="" draggable="false" :style="{ objectFit: el.fit }">
        <div v-else :style="shapeStyle(el)" />
        <template v-if="interactive && selectedId === el.id && !el.locked">
          <span
            v-for="c in corners"
            :key="c"
            class="cc-handle"
            :class="`cc-${c}`"
            :style="{ width: ui(11), height: ui(11), margin: ui(-5.5), borderWidth: ui(1.5) }"
            aria-hidden="true"
            @pointerdown="down(el, $event, c)"
          />
        </template>
      </div>

      <!-- Guías de alineación (solo mientras se arrastra en el editor). -->
      <template v-if="interactive && guides">
        <span v-for="x in guides.x" :key="`gx${x}`" class="cc-guide cc-guide-x" :style="{ left: `${x}px`, width: ui(1) }" />
        <span v-for="y in guides.y" :key="`gy${y}`" class="cc-guide cc-guide-y" :style="{ top: `${y}px`, height: ui(1) }" />
      </template>
    </div>
  </div>
</template>

<style scoped>
.cc-wrap {
  position: relative;
  overflow: hidden;
  max-width: 100%;
}
.cc-page {
  position: absolute;
  top: 0;
  left: 0;
  width: 1123px;
  height: 794px;
  transform-origin: 0 0;
  background-size: cover;
  background-position: center;
  overflow: hidden;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.cc-page.is-interactive {
  overflow: visible;
}
.cc-el {
  position: absolute;
  transform-origin: center;
}
.cc-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  white-space: pre-wrap;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.cc-image img {
  width: 100%;
  height: 100%;
  display: block;
  user-select: none;
}
.is-interactive .cc-el {
  cursor: move;
  touch-action: none;
}
.is-interactive .cc-el.is-locked {
  cursor: default;
}
.is-interactive .cc-el:hover {
  outline: var(--ui-1) solid rgb(11 139 208 / 0.55);
}
.is-interactive .cc-el.is-selected {
  outline: var(--ui-2) solid #0b8bd0;
}
.is-interactive .cc-el.is-selected.is-locked {
  outline-style: dashed;
}
.cc-handle {
  position: absolute;
  background: #fff;
  border-style: solid;
  border-color: #0b8bd0;
  border-radius: 2px;
  z-index: 2;
}
.cc-nw { left: 0; top: 0; cursor: nwse-resize; }
.cc-ne { right: 0; top: 0; cursor: nesw-resize; }
.cc-sw { left: 0; bottom: 0; cursor: nesw-resize; }
.cc-se { right: 0; bottom: 0; cursor: nwse-resize; }
.cc-guide {
  position: absolute;
  background: #e0218a;
  pointer-events: none;
  z-index: 3;
}
.cc-guide-x {
  top: -2000px;
  bottom: -2000px;
}
.cc-guide-y {
  left: -2000px;
  right: -2000px;
}
</style>
