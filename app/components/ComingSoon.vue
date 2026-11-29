<script setup lang="ts">
/** Estado de interfaz para secciones aún en construcción (fases siguientes del plan). */
defineProps<{ title: string; description: string; phase: string }>()
</script>

<template>
  <section class="pixel-frame mx-auto flex max-w-xl flex-col items-center gap-4 p-8 text-center">
    <PixelPixiMascot :size="96" />
    <h1 class="text-2xl font-bold">{{ title }}</h1>
    <p class="text-muted">{{ description }}</p>
    <span class="badge-demo">En construcción · {{ phase }}</span>
    <NuxtLink to="/" class="btn btn-secondary">Volver al inicio</NuxtLink>
  </section>
</template>
