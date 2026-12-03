<script setup lang="ts">
import type { PreguntaEncuesta } from '#shared/utils/surveys'
import { chatHiddenOn } from '#shared/utils/chat-tutor'

/**
 * Encuesta de satisfacción: aparece una sola vez (abajo a la izquierda) a quien le corresponde según la audiencia.
 * Se puede responder u omitir; no aparece durante pruebas con nota. Unos segundos después de cargar, para no estorbar.
 */
type Encuesta = { id: string; title: string; intro: string | null; questions: PreguntaEncuesta[] }
const { user } = useAuth()
const route = useRoute()
const encuesta = ref<Encuesta | null>(null)
const abierta = ref(false)
const respuestas = reactive<Record<string, number | string>>({})
const error = ref('')
const enviando = ref(false)
const gracias = ref(false)
const visible = computed(() => !!encuesta.value && !chatHiddenOn(route.path) && !route.path.startsWith('/admin'))

async function cargar() {
  if (!user.value) return (encuesta.value = null)
  try {
    encuesta.value = (await $fetch<{ encuesta: Encuesta | null }>('/api/surveys/pending')).encuesta
  } catch {
    encuesta.value = null
  }
}
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => (timer = setTimeout(cargar, 8000)))
onBeforeUnmount(() => clearTimeout(timer))
watch(() => user.value?.id, () => cargar())

async function enviar(skip = false) {
  if (!encuesta.value) return
  error.value = ''
  enviando.value = true
  try {
    await $fetch(`/api/surveys/${encuesta.value.id}/respond`, { method: 'POST', body: skip ? { skip: true } : { answers: respuestas } })
    if (skip) encuesta.value = null
    else {
      gracias.value = true
      setTimeout(() => ((encuesta.value = null), (gracias.value = false)), 3500)
    }
  } catch (e) {
    error.value = apiError(e).message
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <aside v-if="visible && encuesta" class="survey pixel-frame" aria-labelledby="encuesta-titulo">
    <p v-if="gracias" class="p-4 text-center font-bold text-accent" role="status">💚 ¡Gracias! Tu opinión nos ayuda a mejorar.</p>
    <template v-else-if="!abierta">
      <div class="flex flex-col gap-2 p-4">
        <p id="encuesta-titulo" class="font-bold">📝 {{ encuesta.title }}</p>
        <p class="text-sm text-muted">{{ encuesta.intro || 'Ayúdanos a mejorar AprendePixel. Toma menos de un minuto.' }}</p>
        <div class="flex gap-2">
          <button type="button" class="btn btn-primary !min-h-9 text-sm" @click="abierta = true">Responder</button>
          <button type="button" class="btn btn-secondary !min-h-9 text-sm" :disabled="enviando" @click="enviar(true)">Ahora no</button>
        </div>
      </div>
    </template>
    <form v-else class="flex max-h-[70vh] flex-col gap-4 overflow-y-auto p-4" novalidate @submit.prevent="enviar()">
      <p id="encuesta-titulo" class="font-bold">📝 {{ encuesta.title }}</p>
      <fieldset v-for="p in encuesta.questions" :key="p.id" class="flex flex-col gap-2">
        <legend class="mb-1 text-sm font-bold">{{ p.texto }}<span v-if="p.opcional" class="font-normal text-muted"> (opcional)</span></legend>
        <div v-if="p.tipo !== 'texto'" class="flex flex-wrap gap-1">
          <label v-for="n in p.tipo === 'nps' ? 11 : 5" :key="n" class="survey-opt" :class="respuestas[p.id] === (p.tipo === 'nps' ? n - 1 : n) && 'sel'">
            <input v-model="respuestas[p.id]" type="radio" class="sr-only" :name="p.id" :value="p.tipo === 'nps' ? n - 1 : n">
            {{ p.tipo === 'nps' ? n - 1 : n }}
          </label>
        </div>
        <p v-if="p.tipo === 'nps'" class="flex justify-between text-xs text-muted"><span>Nada probable</span><span>Muy probable</span></p>
        <p v-else-if="p.tipo === 'escala'" class="flex justify-between text-xs text-muted"><span>Muy poco</span><span>Muchísimo</span></p>
        <textarea v-else :value="(respuestas[p.id] as string | undefined) ?? ''" rows="3" :aria-label="p.texto" @input="respuestas[p.id] = ($event.target as HTMLTextAreaElement).value" maxlength="500" class="rounded border-2 border-border bg-bg p-2 text-sm" />
      </fieldset>
      <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
      <p class="text-xs text-muted">Tus respuestas son anónimas para el equipo: no compartas datos personales.</p>
      <div class="flex gap-2">
        <button class="btn btn-primary !min-h-9 text-sm" :disabled="enviando">{{ enviando ? 'Enviando…' : 'Enviar' }}</button>
        <button type="button" class="btn btn-secondary !min-h-9 text-sm" :disabled="enviando" @click="enviar(true)">Omitir</button>
      </div>
    </form>
  </aside>
</template>

<style scoped>
.survey {
  position: fixed;
  left: 16px;
  bottom: 84px; /* sobre la barra inferior del celular */
  z-index: 45;
  width: min(380px, calc(100vw - 32px));
  background: var(--color-surface, #111);
}
@media (min-width: 768px) {
  .survey {
    bottom: 16px;
  }
}
.survey-opt {
  display: inline-flex;
  min-width: 2.1rem;
  min-height: 2.1rem;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--color-border, #333);
  border-radius: 4px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
}
.survey-opt.sel {
  border-color: var(--color-accent, #4ade80);
  background: color-mix(in srgb, var(--color-accent, #4ade80) 25%, transparent);
}
.survey-opt:focus-within {
  outline: 2px solid var(--color-accent, #4ade80);
  outline-offset: 2px;
}
</style>
