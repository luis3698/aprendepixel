<script setup lang="ts">
/** Avisos breves de recompensas. No roban el foco; se anuncian por aria-live y se cierran solos (barra de tiempo). */
const { toasts, dismiss } = useRewards()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end" aria-live="polite" role="status">
    <TransitionGroup name="toast">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="toast pointer-events-auto relative flex w-full max-w-sm items-start gap-3 overflow-hidden rounded border-2 bg-surface p-3 shadow-[4px_4px_0_0_var(--shadow-ink)]"
        :class="t.kind === 'badge' ? 'border-warning' : 'border-accent'"
      >
        <span class="toast-icon" :class="t.kind === 'badge' ? 'text-warning' : 'text-accent'"><AppIcon :name="t.kind === 'badge' ? 'trophy' : 'star'" /></span>
        <div class="flex-1">
          <p class="pixel-title text-xs" :class="t.kind === 'badge' ? 'text-warning' : 'text-accent'">{{ t.title }}</p>
          <p class="mt-1 text-sm text-muted">{{ t.detail }}</p>
        </div>
        <button type="button" class="text-muted hover:text-text" aria-label="Cerrar aviso" @click="dismiss(t.id)">✕</button>
        <span class="toast-timer" :class="t.kind === 'badge' ? 'bg-warning' : 'bg-accent'" aria-hidden="true" />
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-icon {
  animation: toast-wiggle 600ms steps(4) 2;
}
.toast-timer {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: 100%;
  transform-origin: left;
  animation: toast-timer 5s linear forwards;
}
@keyframes toast-wiggle {
  0%, 100% { transform: rotate(0) scale(1); }
  25% { transform: rotate(-15deg) scale(1.2); }
  75% { transform: rotate(15deg) scale(1.2); }
}
@keyframes toast-timer {
  to { transform: scaleX(0); }
}
/* Entra con un pequeño rebote desde abajo (en pasos, estilo 8 bits). */
.toast-enter-active { transition: opacity 240ms steps(3), transform 320ms steps(4); }
.toast-leave-active { transition: opacity 200ms steps(3), transform 200ms steps(3); }
.toast-enter-from { opacity: 0; transform: translateY(24px) scale(0.92); }
.toast-leave-to { opacity: 0; transform: translateX(24px); }
@media (prefers-reduced-motion: reduce) {
  .toast-icon, .toast-timer { animation: none; }
  .toast-timer { display: none; }
  .toast-enter-active, .toast-leave-active { transition: none; }
}
</style>
