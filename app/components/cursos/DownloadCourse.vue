<script setup lang="ts">
/** Descargar un curso para estudiarlo sin conexión (requiere la app instalada o el sitio en producción con service worker). */
const props = defineProps<{ slug: string; lessonKeys: string[] }>()
const { downloaded, downloadCourse, online } = useOffline()

const supported = ref(false)
const state = ref<'idle' | 'working' | 'done' | 'error'>('idle')
const progress = ref({ done: 0, total: 0 })
onMounted(async () => {
  supported.value = 'serviceWorker' in navigator && !!(await navigator.serviceWorker.getRegistration())
})
const isDownloaded = computed(() => downloaded.value.includes(props.slug))

async function download() {
  state.value = 'working'
  const res = await downloadCourse(props.slug, props.lessonKeys, (done, total) => (progress.value = { done, total }))
  state.value = res && res.failed === 0 ? 'done' : 'error'
}
</script>

<template>
  <div v-if="supported" class="flex flex-col gap-2" aria-live="polite">
    <button
      type="button"
      class="btn btn-secondary w-full text-sm"
      :disabled="state === 'working' || !online"
      @click="download"
    >
      <template v-if="state === 'working'">Descargando… {{ progress.done }}/{{ progress.total }}</template>
      <template v-else-if="isDownloaded || state === 'done'">✓ Disponible sin conexión · Actualizar</template>
      <template v-else>⬇ Descargar para estudiar sin conexión</template>
    </button>
    <p v-if="state === 'error'" class="text-xs text-danger">No se pudo descargar todo. Revisa tu conexión e intenta de nuevo.</p>
    <p v-else-if="isDownloaded || state === 'done'" class="text-xs text-muted">Tus respuestas sin conexión se enviarán al reconectar.</p>
  </div>
</template>
