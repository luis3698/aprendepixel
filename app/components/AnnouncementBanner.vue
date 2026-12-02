<script setup lang="ts">
/** Anuncios de la administración (arriba de cada página). Cada persona puede cerrarlos; se recuerda en el navegador. */
type Item = { id: string; title: string; body: string; link: string | null; image: string | null; tone: 'info' | 'success' | 'warning' }
const { user } = useAuth()
const { data, refresh } = await useFetch<{ items: Item[] }>('/api/announcements', { server: false, default: () => ({ items: [] }) })
watch(() => user.value?.id, () => refresh())

// Los anuncios nuevos aparecen sin recargar: al cambiar de página, al volver a la pestaña y cada minuto.
const route = useRoute()
watch(() => route.path, () => refresh())

const KEY = 'ap-anuncios-cerrados'
const closed = ref<string[]>([])
let timer: ReturnType<typeof setInterval> | undefined
const onVisible = () => document.visibilityState === 'visible' && refresh()
onMounted(() => {
  try {
    closed.value = JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    closed.value = []
  }
  timer = setInterval(onVisible, 60_000)
  document.addEventListener('visibilitychange', onVisible)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', onVisible)
})
function close(id: string) {
  closed.value = [...closed.value, id].slice(-50)
  try {
    localStorage.setItem(KEY, JSON.stringify(closed.value))
  } catch {
    /* sin almacenamiento: se cierra solo en esta visita */
  }
}
const visible = computed(() => data.value.items.filter((i) => !closed.value.includes(i.id)))
const TONE = { info: 'border-info text-info', success: 'border-accent text-accent', warning: 'border-warning text-warning' }
const ICON = { info: '📢', success: '🎉', warning: '⚠️' }
</script>

<template>
  <div v-if="visible.length" class="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pt-4">
    <section v-for="a in visible" :key="a.id" class="overflow-hidden rounded border-2 bg-surface" :class="TONE[a.tone]" role="status" :aria-label="`Anuncio: ${a.title}`">
      <!-- Portada: la imagen es decorativa; el título y el mensaje ya dicen lo importante. -->
      <img v-if="a.image" :src="`/api/announcements/image/${a.image}`" alt="" class="block max-h-56 w-full object-cover" loading="lazy">
      <div class="flex items-start gap-3 p-3">
        <span aria-hidden="true">{{ ICON[a.tone] }}</span>
        <div class="min-w-0 flex-1 text-text">
          <p class="font-bold">{{ a.title }}</p>
          <p class="text-sm">{{ a.body }}</p>
          <NuxtLink v-if="a.link" :to="a.link" class="text-sm font-bold underline">Ver más →</NuxtLink>
        </div>
        <button type="button" class="text-muted hover:text-text" :aria-label="`Cerrar el anuncio ${a.title}`" @click="close(a.id)">✕</button>
      </div>
    </section>
  </div>
</template>
