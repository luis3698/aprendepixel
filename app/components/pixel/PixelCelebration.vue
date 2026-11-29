<script setup lang="ts">
/**
 * Celebración pixel art breve para respuestas correctas (RF-09).
 * - No bloquea: pointer-events none y se oculta sola en ~1,6 s.
 * - Sin parpadeos ni destellos intensos; con movimiento reducido se muestra una insignia estática.
 * - El mensaje para lectores de pantalla lo anuncia el componente que la usa.
 */
const props = defineProps<{ trigger: number }>()
const visible = ref(false)
const { reduceMotion } = usePreferences()
let timer: ReturnType<typeof setTimeout> | undefined

watch(
  () => props.trigger,
  (n) => {
    if (!n) return
    visible.value = false
    clearTimeout(timer)
    requestAnimationFrame(() => {
      visible.value = true
      timer = setTimeout(() => (visible.value = false), 1600)
    })
  },
)
onBeforeUnmount(() => clearTimeout(timer))

const sparkles = [
  { x: -70, y: -40, c: '#fcd34d', d: 0 },
  { x: 70, y: -50, c: '#86efac', d: 80 },
  { x: -90, y: 20, c: '#7dd3fc', d: 160 },
  { x: 95, y: 15, c: '#f9a8d4', d: 40 },
  { x: -30, y: -80, c: '#c4b5fd', d: 120 },
  { x: 35, y: -85, c: '#fcd34d', d: 200 },
]
</script>

<template>
  <Transition name="celebrate">
    <div v-if="visible" class="pointer-events-none fixed inset-0 z-50 flex items-center justify-center" aria-hidden="true">
      <div class="celebrate-stage relative">
        <span
          v-for="(s, i) in (reduceMotion ? [] : sparkles)"
          :key="i"
          class="sparkle absolute left-1/2 top-1/2 size-3"
          :style="{ '--x': `${s.x}px`, '--y': `${s.y}px`, background: s.c, animationDelay: `${s.d}ms` }"
        />
        <div :class="!reduceMotion && 'pixi-jump'" class="rounded border-2 border-accent bg-surface p-3 shadow-[4px_4px_0_0_#14532d]">
          <PixelPixiMascot :size="88" mood="happy" />
          <p class="pixel-title mt-2 text-center text-xs text-accent">¡Bien!</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pixi-jump {
  animation: jump 600ms steps(4) 2;
}
.sparkle {
  opacity: 0;
  animation: sparkle 900ms steps(5) forwards;
}
@keyframes jump {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}
@keyframes sparkle {
  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
  100% { opacity: 0; transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(1); }
}
.celebrate-enter-active, .celebrate-leave-active { transition: opacity 200ms steps(3); }
.celebrate-enter-from, .celebrate-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .pixi-jump, .sparkle { animation: none; }
  .sparkle { display: none; }
}
</style>
