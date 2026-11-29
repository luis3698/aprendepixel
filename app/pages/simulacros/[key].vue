<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Simulacro' })
const route = useRoute()
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/simulacros" class="underline hover:text-text">Simulacros</NuxtLink>
    </nav>
    <PruebasTestRunner :test-key="String(route.params.key)" />
  </div>
</template>
