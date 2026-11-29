<script setup lang="ts">
/** Campo de formulario accesible: etiqueta visible, ayuda y error asociados con aria-describedby. */
const model = defineModel<string>({ default: '' })
const props = withDefaults(
  defineProps<{
    label: string
    type?: string
    autocomplete?: string
    hint?: string
    error?: string
    required?: boolean
    inputmode?: 'email' | 'text' | 'numeric'
  }>(),
  { type: 'text', autocomplete: 'off', hint: undefined, error: undefined, required: true, inputmode: undefined },
)
const id = useId()
const describedBy = computed(() => [props.hint && `${id}-hint`, props.error && `${id}-err`].filter(Boolean).join(' ') || undefined)
const input = ref<HTMLInputElement>()
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="font-bold">{{ label }}</label>
    <p v-if="hint" :id="`${id}-hint`" class="text-sm text-muted">{{ hint }}</p>
    <input
      :id="id"
      ref="input"
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :required="required"
      :aria-invalid="!!error"
      :aria-describedby="describedBy"
      class="min-h-12 rounded border-2 border-border bg-bg px-3 text-text placeholder:text-muted focus:border-accent"
      :class="error && '!border-danger'"
    >
    <p v-if="error" :id="`${id}-err`" class="text-sm font-bold text-danger" role="alert">{{ error }}</p>
  </div>
</template>
