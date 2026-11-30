<script setup lang="ts">
/** Editor de una pregunta (los 7 tipos). Opcional: ejercicio interactivo en JSON. */
const q = defineModel<EditableQuestion>({ required: true })
const props = defineProps<{ competencies: { code: string; name: string; area: string }[]; area?: string; requireCompetency?: boolean }>()
const uid = useId()

const comps = computed(() => (props.area ? props.competencies.filter((c) => c.area === props.area) : props.competencies))
const widgetText = ref(q.value.widget ? JSON.stringify(q.value.widget, null, 2) : '')
const widgetError = ref('')
watch(widgetText, (t) => {
  widgetError.value = ''
  if (!t.trim()) {
    delete q.value.widget
    return
  }
  try {
    q.value.widget = JSON.parse(t)
  } catch {
    widgetError.value = 'JSON inválido.'
  }
})
const changeType = (t: QType) => resetForType(q.value, t)
const acceptedText = computed({
  get: () => (q.value.accepted ?? []).join('\n'),
  set: (v: string) => (q.value.accepted = v.split('\n')),
})
</script>

<template>
  <div class="adm-field" style="gap: 10px">
    <div class="adm-row">
      <div class="adm-field">
        <label :for="`${uid}-type`">Tipo</label>
        <select :id="`${uid}-type`" :value="q.type" @change="changeType(($event.target as HTMLSelectElement).value as QType)">
          <option v-for="t in QUESTION_TYPES" :key="t.value" :value="t.value">{{ t.label }}</option>
        </select>
      </div>
      <div class="adm-field">
        <label :for="`${uid}-key`">Clave</label>
        <input :id="`${uid}-key`" v-model="q.key" class="adm-input" style="width: 150px">
      </div>
      <div class="adm-field">
        <label :for="`${uid}-diff`">Dificultad</label>
        <select :id="`${uid}-diff`" v-model.number="q.difficulty"><option v-for="d in 5" :key="d" :value="d">{{ d }}</option></select>
      </div>
      <div class="adm-field">
        <label :for="`${uid}-pts`">Puntos</label>
        <input :id="`${uid}-pts`" v-model.number="q.points" type="number" min="1" max="10" class="adm-input" style="width: 70px">
      </div>
      <div class="adm-field" style="flex: 1; min-width: 200px">
        <label :for="`${uid}-comp`">Competencia{{ requireCompetency ? ' (obligatoria)' : '' }}</label>
        <select :id="`${uid}-comp`" v-model="q.competency">
          <option :value="undefined">—</option>
          <option v-for="c in comps" :key="c.code" :value="c.code">{{ c.code }} · {{ c.name }}</option>
        </select>
      </div>
    </div>
    <div class="adm-field">
      <label :for="`${uid}-stem`">Enunciado (admite Markdown: **negrita**, listas, tablas, &gt; citas)</label>
      <textarea :id="`${uid}-stem`" v-model="q.stem" rows="3" />
    </div>

    <!-- Opciones -->
    <div v-if="q.type === 'single_choice' || q.type === 'multi_choice'" class="adm-field" style="gap: 6px">
      <span style="font-weight: 500">Opciones <span class="adm-muted">({{ q.type === 'single_choice' ? 'marca la correcta' : 'marca todas las correctas' }})</span></span>
      <div v-for="(o, i) in q.options" :key="i" class="adm-row" style="align-items: center; gap: 6px">
        <input
          :type="q.type === 'single_choice' ? 'radio' : 'checkbox'"
          :name="`${uid}-correct`"
          :checked="o.correct"
          :aria-label="`Opción ${o.key} correcta`"
          @change="q.type === 'single_choice' ? q.options!.forEach((x) => (x.correct = x === o)) : (o.correct = ($event.target as HTMLInputElement).checked)"
        >
        <span class="adm-muted" style="width: 14px">{{ o.key }}</span>
        <input v-model="o.label" class="adm-input" style="flex: 1" :aria-label="`Texto de la opción ${o.key}`">
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="q.options!.length <= 2" @click="q.options!.splice(i, 1)">Quitar</button>
      </div>
      <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" :disabled="q.options!.length >= 8" @click="q.options!.push({ key: nextOptionKey(q.options!.map((x) => x.key)), label: '', correct: false })">+ Opción</button>
    </div>
    <div v-else-if="q.type === 'true_false'" class="adm-row">
      <label><input v-model="q.answer" type="radio" :value="true"> Verdadero</label>
      <label><input v-model="q.answer" type="radio" :value="false"> Falso</label>
    </div>
    <div v-else-if="q.type === 'numeric'" class="adm-row">
      <div class="adm-field"><label :for="`${uid}-val`">Valor correcto</label><input :id="`${uid}-val`" v-model.number="q.value" type="number" step="any" class="adm-input" style="width: 140px"></div>
      <div class="adm-field"><label :for="`${uid}-tol`">Tolerancia (±)</label><input :id="`${uid}-tol`" v-model.number="q.tolerance" type="number" step="any" min="0" class="adm-input" style="width: 110px"></div>
      <div class="adm-field"><label :for="`${uid}-unit`">Unidad</label><input :id="`${uid}-unit`" v-model="q.unit" class="adm-input" style="width: 140px"></div>
    </div>
    <div v-else-if="q.type === 'short_text'" class="adm-field">
      <label :for="`${uid}-acc`">Respuestas aceptadas (una por línea; no importan tildes ni mayúsculas)</label>
      <textarea :id="`${uid}-acc`" v-model="acceptedText" rows="2" />
    </div>
    <div v-else-if="q.type === 'matching'" class="adm-field" style="gap: 6px">
      <span style="font-weight: 500">Parejas (izquierda → derecha)</span>
      <div v-for="(p, i) in q.pairs" :key="i" class="adm-row" style="align-items: center; gap: 6px">
        <input v-model="p.left" class="adm-input" style="flex: 1" :aria-label="`Izquierda ${i + 1}`">
        <span>→</span>
        <input v-model="p.right" class="adm-input" style="flex: 1" :aria-label="`Derecha ${i + 1}`">
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="q.pairs!.length <= 2" @click="q.pairs!.splice(i, 1)">Quitar</button>
      </div>
      <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" :disabled="q.pairs!.length >= 6" @click="q.pairs!.push({ key: nextOptionKey(q.pairs!.map((x) => x.key)), left: '', right: '' })">+ Pareja</button>
    </div>
    <div v-else-if="q.type === 'ordering'" class="adm-field" style="gap: 6px">
      <span style="font-weight: 500">Elementos en el ORDEN CORRECTO (el estudiante los verá mezclados)</span>
      <div v-for="(it, i) in q.items" :key="i" class="adm-row" style="align-items: center; gap: 6px">
        <span class="adm-muted" style="width: 18px">{{ i + 1 }}.</span>
        <input v-model="it.label" class="adm-input" style="flex: 1" :aria-label="`Elemento ${i + 1}`">
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === 0" @click="moveItem(q.items!, i, -1)">↑</button>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === q.items!.length - 1" @click="moveItem(q.items!, i, 1)">↓</button>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="q.items!.length <= 3" @click="q.items!.splice(i, 1)">Quitar</button>
      </div>
      <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" :disabled="q.items!.length >= 8" @click="q.items!.push({ key: nextOptionKey(q.items!.map((x) => x.key)), label: '' })">+ Elemento</button>
    </div>

    <div class="adm-field">
      <label :for="`${uid}-exp`">Explicación (se muestra después de responder)</label>
      <textarea :id="`${uid}-exp`" v-model="q.explanation" rows="2" />
    </div>
    <div class="adm-field">
      <label :for="`${uid}-hint`">Pista (opcional)</label>
      <input :id="`${uid}-hint`" v-model="q.hint" class="adm-input">
    </div>
    <details>
      <summary class="adm-muted" style="cursor: pointer">Ejercicio interactivo (opcional, JSON: recta numérica, fracción o gráfica)</summary>
      <textarea v-model="widgetText" rows="4" style="width: 100%; font-family: monospace; margin-top: 6px" placeholder='{"kind": "number_line", "min": 0, "max": 2, "step": 0.25, "fractions": true}' />
      <p v-if="widgetError" class="adm-alert error">{{ widgetError }}</p>
    </details>
  </div>
</template>
