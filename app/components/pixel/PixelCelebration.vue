<script setup lang="ts">
/**
 * Celebración pixel art breve para respuestas correctas (RF-09).
 * - Confeti de píxeles que sale disparado y cae con gravedad, un destello en anillo y Pixi saltando.
 * - No bloquea: pointer-events none y se oculta sola en ~1,8 s.
 * - Sin parpadeos ni destellos intensos; con movimiento reducido se muestra una insignia estática.
 * - El mensaje para lectores de pantalla lo anuncia el componente que la usa.
 */
const props = defineProps<{ trigger: number }>()
const visible = ref(false)
const phrase = ref('¡Bien!')
const { reduceMotion } = usePreferences()
let timer: ReturnType<typeof setTimeout> | undefined

const PHRASES = ['¡Bien!', '¡Excelente!', '¡Genial!', '¡Lo lograste!', '¡Súper!', '¡Muy bien!', '¡Así se hace!']
const COLORS = ['#fcd34d', '#86efac', '#7dd3fc', '#f9a8d4', '#c4b5fd', '#4ade80', '#fb923c']

type Piece = { dx: number; dy: number; fall: number; rot: number; c: string; s: number; d: number }
const pieces = ref<Piece[]>([])
function burst() {
  pieces.value = Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.4
    const v = 90 + Math.random() * 90
    return {
      dx: Math.cos(a) * v,
      dy: Math.sin(a) * v * 0.8 - 40,
      fall: 120 + Math.random() * 120,
      rot: Math.round(Math.random() * 4) * 90,
      c: COLORS[i % COLORS.length]!,
      s: 6 + Math.round(Math.random() * 2) * 3,
      d: Math.round(Math.random() * 120),
    }
  })
}

watch(
  () => props.trigger,
  (n) => {
    if (!n) return
    visible.value = false
    clearTimeout(timer)
    phrase.value = PHRASES[Math.floor(Math.random() * PHRASES.length)]!
    burst()
    requestAnimationFrame(() => {
      visible.value = true
      timer = setTimeout(() => (visible.value = false), 1800)
    })
  },
)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Transition name="celebrate">
    <div v-if="visible" class="pointer-events-none fixed inset-0 z-50 flex items-center justify-center" aria-hidden="true">
      <div class="relative">
        <template v-if="!reduceMotion">
          <span class="ring" />
          <span
            v-for="(p, i) in pieces"
            :key="i"
            class="confetti"
            :style="{ '--dx': `${p.dx}px`, '--dy': `${p.dy}px`, '--fall': `${p.fall}px`, '--rot': `${p.rot}deg`, width: `${p.s}px`, height: `${p.s}px`, background: p.c, animationDelay: `${p.d}ms` }"
          />
        </template>
        <div :class="!reduceMotion && 'pixi-jump'" class="relative rounded border-2 border-accent bg-surface p-3 shadow-[4px_4px_0_0_var(--shadow-accent)]">
          <PixelPixiMascot :size="88" mood="happy" />
          <p class="pixel-title mt-2 text-center text-xs text-accent">{{ phrase }}</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pixi-jump {
  animation: jump 560ms steps(4) 2;
}
.confetti {
  position: absolute;
  left: 50%;
  top: 50%;
  opacity: 0;
  animation: confetti 1300ms cubic-bezier(0.2, 0.6, 0.4, 1) forwards;
}
.ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 120px;
  height: 120px;
  margin: -60px 0 0 -60px;
  border: 4px dashed var(--color-accent);
  border-radius: 6px;
  opacity: 0;
  animation: ring 650ms steps(5) forwards;
}
@keyframes jump {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-16px); }
}
/* Sale disparado (primer tramo) y luego cae con gravedad mientras gira de a 90°. */
@keyframes confetti {
  0% { opacity: 1; transform: translate(-50%, -50%) rotate(0); }
  45% { opacity: 1; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) rotate(var(--rot)); }
  100% { opacity: 0; transform: translate(calc(-50% + var(--dx) * 1.25), calc(-50% + var(--dy) + var(--fall))) rotate(calc(var(--rot) + 180deg)); }
}
@keyframes ring {
  0% { opacity: 0.9; transform: scale(0.4) rotate(0); }
  100% { opacity: 0; transform: scale(2.2) rotate(45deg); }
}
.celebrate-enter-active, .celebrate-leave-active { transition: opacity 200ms steps(3); }
.celebrate-enter-from, .celebrate-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .pixi-jump, .confetti, .ring { animation: none; }
  .confetti, .ring { display: none; }
}
</style>
