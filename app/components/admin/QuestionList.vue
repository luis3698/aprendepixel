<script setup lang="ts">
/** Lista editable de preguntas (agregar, quitar, ordenar). Cada una se edita en un bloque plegable. */
const list = defineModel<EditableQuestion[]>({ required: true })
const props = defineProps<{ competencies: { code: string; name: string; area: string }[]; area?: string; requireCompetency?: boolean; takenKeys?: string[] }>()
const open = ref<number | null>(null)

function add() {
  const taken = [...(props.takenKeys ?? []), ...list.value.map((q) => q.key)]
  const firstComp = props.competencies.find((c) => !props.area || c.area === props.area)?.code
  list.value.push(newQuestion(taken, props.requireCompetency ? firstComp : undefined))
  open.value = list.value.length - 1
}
function remove(i: number) {
  if (window.confirm('¿Quitar esta pregunta?')) list.value.splice(i, 1)
}
const typeLabel = (t: string) => QUESTION_TYPES.find((x) => x.value === t)?.label ?? t
const preview = (s: string) => (s.replace(/[*_>#`|]/g, '').trim().slice(0, 90) || '(sin enunciado)')
</script>

<template>
  <div class="adm-field" style="gap: 6px">
    <div v-for="(q, i) in list" :key="i" style="border: 1px solid #e1e4e8; border-radius: 6px; background: #fafbfc">
      <div class="adm-row" style="align-items: center; padding: 6px 10px; gap: 8px">
        <button type="button" style="flex: 1; text-align: left; background: none; border: none; cursor: pointer" :aria-expanded="open === i" @click="open = open === i ? null : i">
          <strong>{{ i + 1 }}.</strong> {{ preview(q.stem) }} <span class="adm-badge">{{ typeLabel(q.type) }}</span>
        </button>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === 0" aria-label="Subir pregunta" @click="moveItem(list, i, -1)">↑</button>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === list.length - 1" aria-label="Bajar pregunta" @click="moveItem(list, i, 1)">↓</button>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" @click="remove(i)">Quitar</button>
      </div>
      <div v-if="open === i" style="padding: 10px; border-top: 1px solid #e1e4e8; background: #fff">
        <AdminQuestionEditor v-model="list[i]!" :competencies="competencies" :area="area" :require-competency="requireCompetency" />
      </div>
    </div>
    <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" @click="add">+ Pregunta</button>
  </div>
</template>
