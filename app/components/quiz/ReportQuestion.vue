<script setup lang="ts">
/** Permite reportar un posible error en una pregunta. Lo revisa el equipo editorial. */
const props = defineProps<{ questionId: string }>()
const { user } = useAuth()

const open = ref(false)
const reason = ref('')
const comment = ref('')
const state = ref<'idle' | 'sending' | 'sent'>('idle')
const error = ref('')
const uid = useId()

const reasons = [
  { value: 'wrong_answer', label: 'La respuesta correcta está mal' },
  { value: 'unclear', label: 'La pregunta no se entiende' },
  { value: 'typo', label: 'Tiene un error de escritura' },
  { value: 'inappropriate', label: 'Tiene contenido inapropiado' },
  { value: 'other', label: 'Otro problema' },
]

async function send() {
  error.value = ''
  if (!reason.value) {
    error.value = 'Elige qué problema encontraste.'
    return
  }
  state.value = 'sending'
  try {
    await $fetch(`/api/questions/${props.questionId}/report`, { method: 'POST', body: { reason: reason.value, comment: comment.value } })
    state.value = 'sent'
  } catch (e) {
    error.value = apiError(e).message
    state.value = 'idle'
  }
}
</script>

<template>
  <div v-if="user" class="w-full text-sm">
    <p v-if="state === 'sent'" class="text-muted" role="status">✔ Gracias por avisarnos. Revisaremos esta pregunta.</p>
    <template v-else>
      <button type="button" class="text-muted underline hover:text-text" :aria-expanded="open" :aria-controls="`${uid}-form`" @click="open = !open">
        {{ open ? 'Cancelar reporte' : '⚑ Reportar un error en esta pregunta' }}
      </button>
      <form v-if="open" :id="`${uid}-form`" class="mt-3 flex flex-col gap-3 rounded border-2 border-dashed border-border p-4" novalidate @submit.prevent="send">
        <fieldset class="flex flex-col gap-2">
          <legend class="mb-1 font-bold">¿Qué problema encontraste?</legend>
          <label v-for="r in reasons" :key="r.value" class="flex cursor-pointer items-center gap-2">
            <input v-model="reason" type="radio" :name="`${uid}-reason`" :value="r.value" class="accent-[var(--color-accent)]">
            {{ r.label }}
          </label>
        </fieldset>
        <label class="flex flex-col gap-1">
          <span>Cuéntanos más (opcional)</span>
          <textarea v-model="comment" maxlength="500" rows="3" class="rounded border-2 border-border bg-bg p-2 text-text" />
          <span class="text-xs text-muted">No escribas datos personales como tu nombre, correo o teléfono.</span>
        </label>
        <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
        <button class="btn btn-secondary self-start" :disabled="state === 'sending'">{{ state === 'sending' ? 'Enviando…' : 'Enviar reporte' }}</button>
      </form>
    </template>
  </div>
</template>
