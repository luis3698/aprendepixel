<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'error' | 'success' | 'info' }>(), { tone: 'info' })
</script>

<template>
  <div
    :role="tone === 'error' ? 'alert' : 'status'"
    class="rounded border-2 px-4 py-3 text-sm"
    :class="{
      'border-danger/60 bg-danger/10 text-danger': tone === 'error',
      'border-accent/60 bg-accent/10 text-accent': tone === 'success',
      'border-info/60 bg-info/10 text-info': tone === 'info',
    }"
  >
    <slot />
  </div>
</template>
