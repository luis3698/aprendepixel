<script setup lang="ts">
/** Aviso de conexión: sin red y acciones pendientes de enviar. Anunciado a lectores de pantalla. */
const { online, pending, syncing, flush } = useOffline()
</script>

<template>
  <div role="status" aria-live="polite">
    <div v-if="!online" class="border-b-2 border-info/60 bg-info/10 px-4 py-2 text-center text-sm text-info">
      <strong>Estás sin conexión.</strong> Puedes seguir estudiando los cursos descargados.
      <template v-if="pending"> Tienes {{ pending }} {{ pending === 1 ? 'respuesta guardada' : 'respuestas guardadas' }} para enviar.</template>
    </div>
    <div v-else-if="pending" class="border-b-2 border-accent/60 bg-accent/10 px-4 py-2 text-center text-sm text-accent">
      {{ syncing ? 'Enviando tus respuestas guardadas…' : `Tienes ${pending} ${pending === 1 ? 'respuesta' : 'respuestas'} sin enviar.` }}
      <button v-if="!syncing" type="button" class="ml-2 underline" @click="flush">Enviar ahora</button>
    </div>
  </div>
</template>
