<script setup lang="ts">
/** Activar o desactivar las notificaciones push en este dispositivo. */
const { state, busy, error, refresh, enable, disable } = usePush()
onMounted(refresh)
</script>

<template>
  <section class="pixel-frame flex flex-col gap-3 p-6" aria-labelledby="push-title">
    <h2 id="push-title" class="text-lg font-bold">Notificaciones</h2>
    <p class="text-sm text-muted">Recibe avisos cuando tu docente te asigne un curso o un simulacro, y novedades de AprendePixel. Solo en este dispositivo.</p>

    <p v-if="state === 'demo'" class="text-sm text-muted">Las notificaciones push se activan cuando el sitio usa el proyecto real de Firebase.</p>
    <p v-else-if="state === 'unsupported'" class="text-sm text-muted">Este navegador no permite notificaciones push. Prueba con Chrome, Edge o Firefox actualizados (en iPhone, instala primero la app en la pantalla de inicio).</p>
    <template v-else-if="state !== 'unknown'">
      <p class="text-sm">
        Estado:
        <strong :class="state === 'enabled' ? 'text-accent' : 'text-muted'">{{ state === 'enabled' ? 'Activadas' : state === 'denied' ? 'Bloqueadas en el navegador' : 'Desactivadas' }}</strong>
      </p>
      <div class="flex flex-wrap gap-3">
        <button v-if="state !== 'enabled'" type="button" class="btn btn-primary" :disabled="busy || state === 'denied'" @click="enable">{{ busy ? 'Activando…' : 'Activar notificaciones' }}</button>
        <button v-else type="button" class="btn btn-secondary" :disabled="busy" @click="disable">{{ busy ? 'Desactivando…' : 'Desactivar en este dispositivo' }}</button>
      </div>
    </template>
    <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
  </section>
</template>
