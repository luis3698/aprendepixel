<script setup lang="ts">
/**
 * Pixi animado (inicio): cara pixel art cuyos ojos siguen el cursor (o el último toque en pantallas táctiles).
 * Las pupilas se mueven de píxel en píxel para conservar el estilo; parpadea, se balancea y sonríe al acercarse.
 * Con «movimiento reducido» (del sistema o del menú Aa) solo se mueven los ojos, sin balanceo ni saltos.
 */
const props = withDefaults(defineProps<{ size?: number }>(), { size: 160 })

const C = {
  o: '#052e16', // contorno y lentes
  g: '#4ade80', // cuerpo
  l: '#86efac', // brillo
  d: '#22c55e', // sombra
  w: '#f4fbf6', // blanco de los ojos
  k: '#0b120e', // pupilas y boca
  r: '#f9a8d4', // mejillas
  t: '#fb7185', // lengua
  y: '#fcd34d', // pies
}
// Cuerpo (16 × 16). Los ojos, la boca y las mejillas se dibujan aparte para poder animarlos.
const BODY = [
  '....oooooooo....',
  '..oollllllllloo.',
  '.olllggggggllllo',
  '.oggggggggggggo.',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  'oggggggggggggggo',
  '.odggggggggggdo.',
  '.oddddddddddddo.',
  '..oooooooooooo..',
  '..oyyo....oyyo..',
].map((r) => r.padEnd(16, '.').slice(0, 16))

const bodyPixels = BODY.flatMap((row, y) => [...row].flatMap((ch, x) => (ch !== '.' && C[ch as keyof typeof C] ? [{ x, y, fill: C[ch as keyof typeof C] }] : [])))

// Lentes: marco de 6 × 6 con el blanco del ojo de 4 × 4 dentro.
const EYES = [
  { fx: 1, wx: 2 },
  { fx: 9, wx: 10 },
]
const FRAME_Y = 3
const WHITE_Y = 4

const root = ref<HTMLElement>()
const look = ref({ x: 1, y: 1 }) // desplazamiento de la pupila 2 × 2 dentro del ojo (0, 1 o 2)
const blinking = ref(false)
const near = ref(false)
const jumping = ref(false)
const { reduceMotion } = usePreferences()

let raf = 0
let pending: { x: number; y: number } | null = null
function track(clientX: number, clientY: number) {
  pending = { x: clientX, y: clientY }
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const el = root.value
    if (!el || !pending) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height * 0.38
    const dx = pending.x - cx
    const dy = pending.y - cy
    const dist = Math.hypot(dx, dy)
    // Cerca de la cara mira al frente; lejos, mira en la dirección del cursor (3 posiciones por eje).
    const step = (v: number) => (dist < r.width * 0.18 ? 1 : v > dist * 0.38 ? 2 : v < -dist * 0.38 ? 0 : 1)
    look.value = { x: step(dx), y: step(dy) }
    near.value = dist < r.width * 0.9
  })
}
const onMove = (e: PointerEvent) => track(e.clientX, e.clientY)
const onLeaveWindow = () => {
  look.value = { x: 1, y: 1 }
  near.value = false
}

let blinkTimer: ReturnType<typeof setTimeout> | undefined
function scheduleBlink() {
  blinkTimer = setTimeout(
    () => {
      blinking.value = true
      setTimeout(() => {
        blinking.value = false
        scheduleBlink()
      }, 140)
    },
    2600 + Math.random() * 3200,
  )
}
function poke() {
  if (reduceMotion.value) return
  jumping.value = true
  setTimeout(() => (jumping.value = false), 450)
}

onMounted(() => {
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeaveWindow)
  scheduleBlink()
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerdown', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
  clearTimeout(blinkTimer)
  cancelAnimationFrame(raf)
})

const happy = computed(() => near.value || jumping.value)
// Boca: sonrisa pequeña o boca abierta de alegría.
const mouth = computed(() =>
  happy.value
    ? [
        ...[6, 7, 8, 9].map((x) => ({ x, y: 10, fill: C.o })),
        ...[6, 9].map((x) => ({ x, y: 11, fill: C.o })),
        ...[7, 8].map((x) => ({ x, y: 11, fill: C.t })),
        ...[7, 8].map((x) => ({ x, y: 12, fill: C.o })),
      ]
    : [
        { x: 6, y: 10, fill: C.o },
        { x: 9, y: 10, fill: C.o },
        { x: 7, y: 11, fill: C.o },
        { x: 8, y: 11, fill: C.o },
      ],
)
</script>

<template>
  <div
    ref="root"
    class="pixi-live"
    :class="[!reduceMotion && 'is-animated', jumping && 'is-jumping']"
    :style="{ width: `${props.size}px` }"
    role="img"
    :aria-label="happy ? 'Pixi, la mascota de AprendePixel, sonriendo' : 'Pixi, la mascota de AprendePixel'"
    @click="poke"
  >
    <svg viewBox="0 0 16 16" :width="props.size" :height="props.size" shape-rendering="crispEdges" aria-hidden="true">
      <rect v-for="(p, i) in bodyPixels" :key="`b${i}`" :x="p.x" :y="p.y" width="1" height="1" :fill="p.fill" />
      <!-- Lentes y ojos -->
      <g v-for="(e, i) in EYES" :key="`e${i}`">
        <rect :x="e.fx" :y="FRAME_Y" width="6" height="6" :fill="C.o" />
        <template v-if="!blinking">
          <rect :x="e.wx" :y="WHITE_Y" width="4" height="4" :fill="C.w" />
          <rect :x="e.wx + look.x" :y="WHITE_Y + look.y" width="2" height="2" :fill="C.k" />
          <rect :x="e.wx + look.x" :y="WHITE_Y + look.y" width="1" height="1" fill="#ffffff" opacity="0.55" />
        </template>
        <template v-else>
          <rect :x="e.wx" :y="WHITE_Y" width="4" height="4" :fill="C.g" />
          <rect :x="e.wx" :y="WHITE_Y + 2" width="4" height="1" :fill="C.k" />
        </template>
      </g>
      <rect x="7" y="5" width="2" height="1" :fill="C.o" />
      <!-- Mejillas y boca -->
      <rect x="2" y="10" width="2" height="1" :fill="C.r" :opacity="happy ? 1 : 0.7" />
      <rect x="12" y="10" width="2" height="1" :fill="C.r" :opacity="happy ? 1 : 0.7" />
      <rect v-for="(p, i) in mouth" :key="`m${i}`" :x="p.x" :y="p.y" width="1" height="1" :fill="p.fill" />
    </svg>
  </div>
</template>

<style scoped>
.pixi-live {
  display: inline-block;
  line-height: 0;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.pixi-live svg {
  display: block;
  overflow: visible;
}
/* Balanceo de 2 pasos, como en los videojuegos de 8 bits. */
.pixi-live.is-animated svg {
  animation: pixi-bob 1.2s steps(1) infinite;
}
.pixi-live.is-animated.is-jumping svg {
  animation: pixi-jump 0.45s steps(4) 1;
}
@keyframes pixi-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3.125%);
  }
}
@keyframes pixi-jump {
  0% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-18.75%);
  }
  100% {
    transform: translateY(0);
  }
}
</style>
