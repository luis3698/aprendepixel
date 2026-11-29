<script setup lang="ts">
import type { PublicQuestion, Response, Solution } from '~/types/learning'

/**
 * Control de respuesta para los 7 tipos de pregunta. Accesible con teclado:
 * - ordenar: botones Subir/Bajar (sin arrastrar).
 * - emparejar: un selector por elemento.
 * - ejercicios interactivos (recta, fracción, gráfica): reemplazan la casilla numérica.
 * Emite la respuesta normalizada o null si está incompleta.
 */
const props = defineProps<{ question: PublicQuestion; disabled?: boolean; solution?: Solution | null; labelledby?: string }>()
const emit = defineEmits<{ change: [Response | null] }>()
const uid = useId()

const single = ref<string>('')
const multi = ref<string[]>([])
const order = ref<string[]>(props.question.type === 'ordering' ? props.question.options!.map((o) => o.key) : [])
const pairs = reactive<Record<string, string>>({})
const numeric = ref('')
const text = ref('')
const widgetValue = ref<number | null>(null)
/** La figura es la forma de responder (solo en preguntas numéricas). */
const interactive = computed(() => !!props.question.widget && props.question.type === 'numeric')
const live = ref('')

const labelOf = (key: string) => props.question.options?.find((o) => o.key === key)?.labelHtml ?? key

const response = computed<Response | null>(() => {
  const q = props.question
  switch (q.type) {
    case 'single_choice':
    case 'true_false':
      return single.value ? { option: single.value } : null
    case 'multi_choice':
      return multi.value.length ? { options: [...multi.value] } : null
    case 'ordering':
      return { order: [...order.value] }
    case 'matching':
      return q.options!.every((o) => pairs[o.key]) ? { pairs: { ...pairs } } : null
    case 'numeric': {
      if (interactive.value) return widgetValue.value !== null ? { value: widgetValue.value } : null
      const n = parseColombianNumber(numeric.value)
      return n !== null ? { value: n } : null
    }
    case 'short_text':
      return text.value.trim() ? { text: text.value.trim() } : null
  }
})
watch(response, (r) => emit('change', r), { immediate: true, deep: true, flush: 'sync' })

function move(i: number, dir: -1 | 1) {
  const j = i + dir
  if (j < 0 || j >= order.value.length) return
  const arr = [...order.value]
  ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
  order.value = arr
  live.value = `Movido a la posición ${j + 1} de ${arr.length}.`
}

/** Estado visual de cada opción tras responder. */
function optionState(key: string) {
  const s = props.solution
  if (!s?.options) return ''
  const chosen = props.question.type === 'multi_choice' ? multi.value.includes(key) : single.value === key
  if (s.options.includes(key)) return '!border-accent bg-accent/10'
  if (chosen) return '!border-danger bg-danger/10'
  return 'opacity-70'
}

const inputClass = 'min-h-12 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent disabled:opacity-80'
</script>

<template>
  <div class="flex flex-col gap-3">
    <QuizInteractiveWidget
      v-if="question.widget"
      v-model="widgetValue"
      :widget="question.widget"
      :interactive="interactive"
      :disabled="disabled"
      :correct-value="interactive ? solution?.value : undefined"
      :labelledby="labelledby"
    />

    <!-- Selección única / verdadero-falso -->
    <div v-if="question.type === 'single_choice' || question.type === 'true_false'" role="radiogroup" :aria-labelledby="labelledby" class="grid gap-2" :class="question.type === 'true_false' && 'sm:grid-cols-2'">
      <label v-for="o in question.options" :key="o.key" class="flex cursor-pointer items-center gap-3 rounded border-2 border-border p-3 hover:border-accent/60" :class="[single === o.key && 'border-accent/80', optionState(o.key)]">
        <input v-model="single" type="radio" :name="`${uid}-r`" :value="o.key" :disabled="disabled" class="size-5 accent-[var(--color-accent)]">
        <span v-html="o.labelHtml" />
      </label>
    </div>

    <!-- Selección múltiple -->
    <fieldset v-else-if="question.type === 'multi_choice'" class="grid gap-2">
      <legend class="sr-only">Elige todas las opciones correctas</legend>
      <label v-for="o in question.options" :key="o.key" class="flex cursor-pointer items-center gap-3 rounded border-2 border-border p-3 hover:border-accent/60" :class="[multi.includes(o.key) && 'border-accent/80', optionState(o.key)]">
        <input v-model="multi" type="checkbox" :value="o.key" :disabled="disabled" class="size-5 accent-[var(--color-accent)]">
        <span v-html="o.labelHtml" />
      </label>
    </fieldset>

    <!-- Ordenar -->
    <div v-else-if="question.type === 'ordering'">
      <ol class="flex flex-col gap-2">
        <li v-for="(key, i) in order" :key="key" class="flex items-center gap-3 rounded border-2 border-border bg-surface-2 p-2 pl-3" :class="solution?.order && (solution.order[i] === key ? '!border-accent' : '!border-danger')">
          <span class="pixel-title w-6 text-xs text-accent">{{ i + 1 }}</span>
          <span class="flex-1" v-html="labelOf(key)" />
          <span class="flex gap-1">
            <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled || i === 0" :aria-label="`Subir elemento ${i + 1}`" @click="move(i, -1)">↑</button>
            <button type="button" class="btn btn-secondary !min-h-10 !px-3" :disabled="disabled || i === order.length - 1" :aria-label="`Bajar elemento ${i + 1}`" @click="move(i, 1)">↓</button>
          </span>
        </li>
      </ol>
      <p class="sr-only" aria-live="polite">{{ live }}</p>
    </div>

    <!-- Emparejar -->
    <div v-else-if="question.type === 'matching'" class="flex flex-col gap-2">
      <div v-for="o in question.options" :key="o.key" class="grid items-center gap-2 rounded border-2 border-border p-3 sm:grid-cols-2" :class="solution?.pairs && (solution.pairs[o.key] === pairs[o.key] ? '!border-accent' : '!border-danger')">
        <label :for="`${uid}-${o.key}`" class="font-bold" v-html="o.labelHtml" />
        <select :id="`${uid}-${o.key}`" v-model="pairs[o.key]" :disabled="disabled" :class="inputClass">
          <option value="" disabled>Elige…</option>
          <option v-for="c in question.choices" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
    </div>

    <!-- Numérica -->
    <div v-else-if="question.type === 'numeric' && !interactive" class="flex items-center gap-3">
      <label :for="`${uid}-num`" class="sr-only">Tu respuesta numérica</label>
      <input :id="`${uid}-num`" v-model="numeric" type="text" inputmode="decimal" autocomplete="off" placeholder="Escribe un número" :disabled="disabled" :class="[inputClass, 'max-w-48']">
      <span v-if="question.unit" class="text-muted">{{ question.unit }}</span>
    </div>

    <!-- Respuesta corta -->
    <div v-else-if="question.type === 'short_text'">
      <label :for="`${uid}-txt`" class="sr-only">Tu respuesta</label>
      <input :id="`${uid}-txt`" v-model="text" type="text" autocomplete="off" maxlength="255" placeholder="Escribe tu respuesta" :disabled="disabled" :class="[inputClass, 'max-w-sm']">
    </div>
  </div>
</template>
