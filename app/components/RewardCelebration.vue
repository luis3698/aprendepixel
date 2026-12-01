<script setup lang="ts">
/**
 * Celebración grande de logros (insignia nueva, reto cumplido, curso completado).
 * Muestra una tarjeta a la vez con la insignia girando sobre rayos de luz y confeti pixel.
 * No roba el foco ni bloquea la página: se cierra sola (o con el botón) y se anuncia por aria-live.
 */
const { celebrations, dismissCelebration } = useRewards()
const { reduceMotion } = usePreferences()
const current = computed(() => celebrations.value[0] ?? null)
let timer: ReturnType<typeof setTimeout> | undefined
watch(
  () => current.value?.id,
  (id) => {
    clearTimeout(timer)
    if (id) timer = setTimeout(() => dismissCelebration(id), 4800)
  },
)
onBeforeUnmount(() => clearTimeout(timer))

const COLORS = ['#fcd34d', '#86efac', '#7dd3fc', '#f9a8d4', '#c4b5fd', '#fb923c']
const confetti = Array.from({ length: 22 }, (_, i) => ({
  x: Math.round((i / 22) * 100),
  d: (i * 137) % 900,
  c: COLORS[i % COLORS.length],
  s: 6 + (i % 3) * 3,
  dur: 1600 + ((i * 53) % 900),
}))
const TONE: Record<string, string> = { badge: 'is-badge', challenge: 'is-challenge', course: 'is-course' }
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-[60] flex items-start justify-center px-4 pt-24" aria-live="polite">
    <Transition name="logro">
      <section v-if="current" :key="current.id" class="logro pointer-events-auto" :class="[TONE[current.kind], !reduceMotion && 'is-animated']" role="status">
        <div v-if="!reduceMotion" class="logro-confetti" aria-hidden="true">
          <span v-for="(p, i) in confetti" :key="i" :style="{ left: `${p.x}%`, width: `${p.s}px`, height: `${p.s}px`, background: p.c, animationDelay: `${p.d}ms`, animationDuration: `${p.dur}ms` }" />
        </div>
        <div class="logro-badge" aria-hidden="true">
          <span class="logro-rays" />
          <span class="logro-icon"><AppIcon :name="current.icon" /></span>
        </div>
        <p class="pixel-title logro-title">{{ current.title }}</p>
        <p class="logro-name">{{ current.name }}</p>
        <p v-if="current.detail" class="logro-detail">{{ current.detail }}</p>
        <div class="logro-actions">
          <NuxtLink v-if="current.kind !== 'challenge'" to="/perfil" class="btn btn-primary !min-h-9 text-sm" @click="dismissCelebration(current.id)">Ver en mi perfil</NuxtLink>
          <button type="button" class="btn btn-secondary !min-h-9 text-sm" @click="dismissCelebration(current.id)">Seguir</button>
        </div>
        <span v-if="celebrations.length > 1" class="logro-more">+{{ celebrations.length - 1 }}</span>
      </section>
    </Transition>
  </div>
</template>

<style scoped>
.logro {
  --tone: var(--color-warning);
  position: relative;
  width: min(360px, 100%);
  padding: 22px 20px 18px;
  background: var(--color-surface);
  border: 3px solid var(--tone);
  box-shadow: 6px 6px 0 0 var(--shadow-ink);
  border-radius: 6px;
  text-align: center;
  overflow: hidden;
}
.logro.is-challenge {
  --tone: var(--color-accent);
}
.logro.is-course {
  --tone: var(--color-info);
}
.logro-badge {
  position: relative;
  width: 96px;
  height: 96px;
  margin: 0 auto 10px;
  display: grid;
  place-items: center;
}
.logro-rays {
  position: absolute;
  inset: -26px;
  background: repeating-conic-gradient(from 0deg, color-mix(in srgb, var(--tone) 38%, transparent) 0deg 14deg, transparent 14deg 30deg);
  border-radius: 50%;
  mask: radial-gradient(circle, #000 40%, transparent 70%);
}
.logro-icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  background: var(--color-bg);
  border: 3px solid var(--tone);
  color: var(--tone);
  border-radius: 6px;
  box-shadow: 4px 4px 0 0 var(--shadow-ink);
}
.logro-icon :deep(svg) {
  width: 44px;
  height: 44px;
}
.logro-title {
  margin: 0;
  font-size: 13px;
  color: var(--tone);
}
.logro-name {
  margin: 8px 0 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
}
.logro-detail {
  margin: 4px 0 0;
  font-size: 0.9rem;
  color: var(--color-muted);
}
.logro-actions {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
}
.logro-more {
  position: absolute;
  top: 8px;
  right: 10px;
  font-size: 12px;
  color: var(--color-muted);
}
.logro-confetti {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.logro-confetti span {
  position: absolute;
  top: -12px;
  opacity: 0;
  animation-name: logro-fall;
  animation-timing-function: steps(10);
  animation-fill-mode: forwards;
}

/* Animaciones (solo si no se pidió movimiento reducido). */
.is-animated .logro-rays {
  animation: logro-spin 6s linear infinite;
}
.is-animated .logro-icon {
  animation: logro-icon 900ms steps(6) 1;
}
@keyframes logro-spin {
  to { transform: rotate(360deg); }
}
@keyframes logro-icon {
  0% { transform: scale(0) rotate(-180deg); }
  60% { transform: scale(1.25) rotate(15deg); }
  80% { transform: scale(0.95) rotate(-5deg); }
  100% { transform: scale(1) rotate(0); }
}
@keyframes logro-fall {
  0% { opacity: 1; transform: translateY(0) rotate(0); }
  100% { opacity: 0; transform: translateY(330px) rotate(270deg); }
}
.logro-enter-active {
  transition: opacity 220ms steps(3), transform 320ms steps(4);
}
.logro-leave-active {
  transition: opacity 200ms steps(3), transform 200ms steps(3);
}
.logro-enter-from {
  opacity: 0;
  transform: translateY(-24px) scale(0.9);
}
.logro-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
@media (prefers-reduced-motion: reduce) {
  .logro-rays, .logro-icon { animation: none !important; }
  .logro-enter-active, .logro-leave-active { transition: none; }
}
</style>
