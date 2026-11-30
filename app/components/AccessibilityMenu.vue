<script setup lang="ts">
/** Menú de accesibilidad ("Aa") en la barra superior. Diálogo accesible: Esc cierra y el foco vuelve al botón. */
const { prefs, update } = usePreferences()
const open = ref(false)
const button = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const uid = useId()

async function toggle() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button, input')?.focus()
  }
}
function close() {
  open.value = false
  button.value?.focus()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}
function onClickOutside(e: MouseEvent) {
  if (open.value && !panel.value?.contains(e.target as Node) && !button.value?.contains(e.target as Node)) open.value = false
}
onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.addEventListener('click', onClickOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onClickOutside)
})

const idx = computed(() => Math.max(0, TEXT_SIZES.indexOf(prefs.value.textSize as (typeof TEXT_SIZES)[number])))
const setSize = (i: number) => update({ textSize: TEXT_SIZES[Math.min(TEXT_SIZES.length - 1, Math.max(0, i))] })
const ttsSupported = computed(() => import.meta.client && 'speechSynthesis' in window)
</script>

<template>
  <div class="relative">
    <button
      ref="button"
      type="button"
      class="btn btn-secondary !min-h-10 !px-3 text-sm"
      :aria-expanded="open"
      :aria-controls="`${uid}-panel`"
      aria-label="Opciones de accesibilidad"
      @click.stop="toggle"
    >
      <span aria-hidden="true" class="font-bold">Aa</span>
    </button>

    <div
      v-if="open"
      :id="`${uid}-panel`"
      ref="panel"
      role="dialog"
      aria-modal="false"
      :aria-labelledby="`${uid}-title`"
      class="pixel-frame absolute right-0 top-12 z-50 flex w-72 flex-col gap-4 p-4"
    >
      <h2 :id="`${uid}-title`" class="font-bold">Accesibilidad</h2>

      <div class="flex flex-col gap-2">
        <p class="text-sm font-bold">Tamaño del texto: {{ prefs.textSize }}%</p>
        <div class="flex gap-2">
          <button type="button" class="btn btn-secondary !min-h-10 flex-1" :disabled="idx === 0" aria-label="Texto más pequeño" @click="setSize(idx - 1)">A−</button>
          <button type="button" class="btn btn-secondary !min-h-10 flex-1" :disabled="prefs.textSize === 100" @click="update({ textSize: 100 })">Normal</button>
          <button type="button" class="btn btn-secondary !min-h-10 flex-1" :disabled="idx === TEXT_SIZES.length - 1" aria-label="Texto más grande" @click="setSize(idx + 1)">A+</button>
        </div>
      </div>

      <fieldset class="flex flex-col gap-2">
        <legend class="mb-1 text-sm font-bold">Tema de colores</legend>
        <div class="flex gap-2">
          <button
            v-for="t in ([['dark', '🌙 Oscuro'], ['light', '☀️ Claro'], ['system', '⚙️ Auto']] as const)"
            :key="t[0]"
            type="button"
            class="btn !min-h-10 flex-1 !px-2 text-xs"
            :class="prefs.theme === t[0] ? 'btn-primary' : 'btn-secondary'"
            :aria-pressed="prefs.theme === t[0]"
            @click="update({ theme: t[0] })"
          >
            {{ t[1] }}
          </button>
        </div>
      </fieldset>

      <label class="flex cursor-pointer items-center justify-between gap-3">
        <span class="text-sm"><strong>Alto contraste</strong><span class="block text-xs text-muted">Negro y blanco puros, bordes marcados.</span></span>
        <input type="checkbox" role="switch" class="size-5 accent-[var(--color-accent)]" :checked="prefs.highContrast" @change="update({ highContrast: ($event.target as HTMLInputElement).checked })">
      </label>

      <label class="flex cursor-pointer items-center justify-between gap-3">
        <span class="text-sm"><strong>Reducir movimiento</strong><span class="block text-xs text-muted">Sin animaciones ni celebraciones animadas.</span></span>
        <input type="checkbox" role="switch" class="size-5 accent-[var(--color-accent)]" :checked="prefs.reducedMotion" @change="update({ reducedMotion: ($event.target as HTMLInputElement).checked })">
      </label>

      <label v-if="ttsSupported" class="flex cursor-pointer items-center justify-between gap-3">
        <span class="text-sm"><strong>Lectura en voz alta</strong><span class="block text-xs text-muted">Botón "Escuchar" también en cada pregunta.</span></span>
        <input type="checkbox" role="switch" class="size-5 accent-[var(--color-accent)]" :checked="prefs.ttsEnabled" @change="update({ ttsEnabled: ($event.target as HTMLInputElement).checked })">
      </label>

      <button type="button" class="self-end text-sm underline" @click="close">Cerrar</button>
    </div>
  </div>
</template>
