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
}>()
const emit = defineEmits<{
  select: [id: string | null]
  'drag-start': [id: string, e: PointerEvent, mode: 'move' | 'resize']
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

/** El cuadro para cambiar el tamaño mide siempre lo mismo en pantalla, aunque el lienzo esté reducido. */
const handleStyle = computed(() => {
  const size = 16 / scale.value
  return { width: `${size}px`, height: `${size}px`, right: `${-size / 2}px`, bottom: `${-size / 2}px`, borderWidth: `${2 / scale.value}px` }
})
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

function down(el: CertElement, e: PointerEvent, mode: 'move' | 'resize' = 'move') {
  if (!props.interactive) return
  e.stopPropagation()
  emit('select', el.id)
  emit('drag-start', el.id, e, mode)
}
</script>

<template>
  <div ref="wrap" class="cc-wrap" :style="{ width: width ? `${width}px` : '100%', height: `${CERT_H * scale}px` }">
    <div
      class="cc-page"
      :class="interactive && 'is-interactive'"
      :style="{ transform: `scale(${scale})`, background: design.background, backgroundImage: design.backgroundAssetId ? `url(${assetUrl(design.backgroundAssetId)})` : undefined }"
      @pointerdown.self="interactive && emit('select', null)"
    >
      <div
        v-for="el in design.elements"
        :key="el.id"
        class="cc-el"
        :class="[`cc-${el.type}`, interactive && selectedId === el.id && 'is-selected']"
        :style="boxStyle(el)"
        @pointerdown="down(el, $event)"
      >
        <div v-if="el.type === 'text'" class="cc-text" :style="textStyle(el)">{{ fillPlaceholders(el.text, data) }}</div>
        <img v-else-if="el.type === 'image'" :src="assetUrl(el.assetId)" alt="" draggable="false" :style="{ objectFit: el.fit }">
        <div v-else :style="shapeStyle(el)" />
        <span v-if="interactive && selectedId === el.id" class="cc-handle" :style="handleStyle" aria-hidden="true" @pointerdown="down(el, $event, 'resize')" />
      </div>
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
.is-interactive .cc-el:hover {
  outline: 1px dashed #60a5fa;
}
.is-interactive .cc-el.is-selected {
  outline: 2px solid #2563eb;
}
.cc-handle {
  position: absolute;
  background: #2563eb;
  border: 2px solid #fff;
  border-radius: 3px;
  cursor: nwse-resize;
}
</style>
