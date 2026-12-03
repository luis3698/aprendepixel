<script setup lang="ts">
import { ESTILOS_EXPLICACION, pedirExplicacion, type EstiloExplicacion } from '#shared/utils/chat-tutor'

/**
 * «Explícamelo distinto»: el estudiante elige otra forma de explicación y el Tutor Pixel (IA) la da en el chat.
 * Con `pregunta`, pide el concepto de una pregunta fallada sin revelar la respuesta.
 */
const props = defineProps<{ tema: string; pregunta?: string; compacto?: boolean }>()
const available = useTutorAvailable()
const request = useTutorRequest()
const pedir = (id: EstiloExplicacion) => (request.value = pedirExplicacion(id, props.tema, props.pregunta))
</script>

<template>
  <div v-if="available" class="flex flex-col gap-2" :class="compacto ? '' : 'pixel-frame p-4'">
    <p class="text-sm font-bold"><span aria-hidden="true">🔄</span> {{ pregunta ? '¿Sigue sin quedarte claro? Pídele al tutor otra explicación:' : '¿No te quedó claro? Explícamelo distinto:' }}</p>
    <div class="flex flex-wrap gap-2">
      <button v-for="e in ESTILOS_EXPLICACION" :key="e.id" type="button" class="btn btn-secondary !min-h-9 text-sm" @click="pedir(e.id)">
        <span aria-hidden="true">{{ e.icono }}</span> {{ e.etiqueta }}
      </button>
    </div>
    <p v-if="!compacto" class="text-xs text-muted">Te responde Tutor Pixel (IA) en el chat. Puede equivocarse: compáralo con la lección.</p>
  </div>
</template>
