<script setup lang="ts">
/** Avisos breves de recompensas. No roban el foco; se anuncian por aria-live y se cierran solos. */
const { toasts, dismiss } = useRewards()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 md:bottom-6 md:items-end" aria-live="polite" role="status">
    <TransitionGroup name="toast">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded border-2 bg-surface p-3 shadow-[4px_4px_0_0_var(--shadow-ink)]"
        :class="t.kind === 'badge' ? 'border-warning' : 'border-accent'"
      >
        <span :class="t.kind === 'badge' ? 'text-warning' : 'text-accent'"><AppIcon :name="t.kind === 'badge' ? 'trophy' : 'star'" /></span>
        <div class="flex-1">
          <p class="pixel-title text-xs" :class="t.kind === 'badge' ? 'text-warning' : 'text-accent'">{{ t.title }}</p>
          <p class="mt-1 text-sm text-muted">{{ t.detail }}</p>
        </div>
        <button type="button" class="text-muted hover:text-text" aria-label="Cerrar aviso" @click="dismiss(t.id)">✕</button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: opacity 200ms steps(3), transform 200ms steps(3); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(8px); }
@media (prefers-reduced-motion: reduce) {
  .toast-enter-active, .toast-leave-active { transition: none; }
}
</style>
