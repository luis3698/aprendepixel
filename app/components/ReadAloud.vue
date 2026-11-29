<script setup lang="ts">
/**
 * Lectura en voz alta con la voz del propio navegador (Web Speech API): gratis, sin enviar datos a terceros.
 * Nunca se reproduce sola: el estudiante decide cuándo escuchar. Se detiene al salir de la página.
 * Lee el texto por frases para evitar cortes de algunos navegadores con textos largos.
 */
const props = withDefaults(defineProps<{ target: () => HTMLElement | null | undefined; lang?: string; label?: string; compact?: boolean }>(), {
  lang: 'es-CO',
  label: 'Escuchar',
  compact: false,
})

const supported = ref(false)
const state = ref<'idle' | 'playing' | 'paused'>('idle')
let queue: string[] = []

onMounted(() => (supported.value = 'speechSynthesis' in window))
onBeforeUnmount(stop)
const route = useRoute()
watch(() => route.fullPath, stop)

function pickVoice() {
  const voices = speechSynthesis.getVoices()
  const base = props.lang.slice(0, 2)
  return voices.find((v) => v.lang === props.lang) ?? voices.find((v) => v.lang.startsWith(base)) ?? null
}

function textToRead() {
  const el = props.target()
  if (!el) return ''
  const clone = el.cloneNode(true) as HTMLElement
  clone.querySelectorAll('[aria-hidden="true"], .sr-only, button, pre').forEach((n) => n.remove())
  return (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim()
}

function speakNext() {
  const sentence = queue.shift()
  if (!sentence) {
    state.value = 'idle'
    return
  }
  const u = new SpeechSynthesisUtterance(sentence)
  u.lang = props.lang
  const voice = pickVoice()
  if (voice) u.voice = voice
  u.rate = 0.95
  u.onend = () => state.value !== 'idle' && speakNext()
  u.onerror = () => (state.value = 'idle')
  speechSynthesis.speak(u)
}

function play() {
  if (state.value === 'paused') {
    speechSynthesis.resume()
    state.value = 'playing'
    return
  }
  speechSynthesis.cancel()
  queue = textToRead().match(/[^.!?¿¡]+[.!?]*|\S+/g)?.map((s) => s.trim()).filter(Boolean) ?? []
  if (!queue.length) return
  state.value = 'playing'
  speakNext()
}
function pause() {
  speechSynthesis.pause()
  state.value = 'paused'
}
function stop() {
  if (import.meta.client && 'speechSynthesis' in window) speechSynthesis.cancel()
  queue = []
  state.value = 'idle'
}
</script>

<template>
  <div v-if="supported" class="inline-flex items-center gap-2" role="group" :aria-label="`Lectura en voz alta: ${label}`">
    <button
      v-if="state !== 'playing'"
      type="button"
      class="btn btn-secondary text-sm"
      :class="compact ? '!min-h-9 !px-3' : '!min-h-10'"
      @click="play"
    >
      <span aria-hidden="true">🔊</span> {{ state === 'paused' ? 'Continuar' : label }}
    </button>
    <button v-else type="button" class="btn btn-secondary text-sm" :class="compact ? '!min-h-9 !px-3' : '!min-h-10'" @click="pause">
      <span aria-hidden="true">⏸</span> Pausar
    </button>
    <button v-if="state !== 'idle'" type="button" class="btn btn-secondary text-sm" :class="compact ? '!min-h-9 !px-3' : '!min-h-10'" @click="stop">
      <span aria-hidden="true">⏹</span> Detener
    </button>
  </div>
</template>
