<script setup lang="ts">
/** Navegación del panel de editores. */
const route = useRoute()
const LINKS = [
  { to: '/editor/cursos', label: 'Cursos' },
  { to: '/editor/reportes', label: 'Reportes de preguntas' },
]
</script>

<template>
  <nav aria-label="Panel de editores" class="flex flex-wrap items-center gap-2 text-sm">
    <span class="pixel-title text-[10px] text-muted">Panel de editores</span>
    <NuxtLink
      v-for="l in LINKS"
      :key="l.to"
      :to="l.to"
      class="rounded border-2 px-3 py-1"
      :class="route.path.startsWith(l.to) ? 'border-accent text-accent' : 'border-border text-muted hover:text-text'"
      :aria-current="route.path === l.to ? 'page' : undefined"
    >
      {{ l.label }}
    </NuxtLink>
  </nav>
</template>
