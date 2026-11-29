<script setup lang="ts">
const { public: cfg } = useRuntimeConfig()
</script>

<template>
  <div v-if="cfg.demoMode" role="note" class="border-b border-warning/40 bg-warning/10 px-4 py-2 text-center text-sm text-warning">
    <strong>Versión de demostración en construcción.</strong>
    Los cursos y datos son de ejemplo; no uses información real de estudiantes.
  </div>
</template>
