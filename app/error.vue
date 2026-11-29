<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => (notFound.value ? 'Página no encontrada' : 'Error') })
</script>

<template>
  <NuxtLayout>
    <section class="pixel-frame mx-auto flex max-w-xl flex-col items-center gap-4 p-8 text-center">
      <PixelPixiMascot :size="96" />
      <h1 class="pixel-title text-base">{{ notFound ? 'Nivel no encontrado' : 'Algo salió mal' }}</h1>
      <p class="text-muted">
        {{ notFound ? 'Esta página no existe o cambió de lugar.' : 'Tuvimos un problema. Intenta de nuevo en un momento.' }}
      </p>
      <button class="btn btn-primary" @click="clearError({ redirect: '/' })">Volver al inicio</button>
    </section>
  </NuxtLayout>
</template>
