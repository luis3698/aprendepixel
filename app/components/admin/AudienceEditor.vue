<script setup lang="ts">
/**
 * Público de un contenido personalizado: colegios y/o grados que pueden verlo.
 * Sin reglas = lo ven todos.
 */
const props = defineProps<{ kind: 'courses' | 'tests' | 'paths'; contentKey: string }>()
type Rule = { schoolId: number | null; schoolName: string | null; municipality: string | null; grade: number | null }
const { data, refresh } = await useFetch<{ rules: Rule[] }>(() => `/api/admin/content/${props.kind}/${props.contentKey}/audience`)
const rules = ref<Rule[]>([])
watch(data, (d) => (rules.value = structuredClone(toRaw(d?.rules ?? []))), { immediate: true })

const { data: departments } = await useFetch<{ code: string; name: string }[]>('/api/geo/departments')
const add = reactive({ department: '', municipality: '', school: '', grade: '' })
const municipalities = ref<{ code: string; name: string }[]>([])
const schools = ref<{ id: number; name: string }[]>([])
watch(() => add.department, async (d) => {
  add.municipality = ''
  municipalities.value = d ? await $fetch('/api/geo/municipalities', { query: { department: d } }) : []
})
watch(() => add.municipality, async (m) => {
  add.school = ''
  schools.value = m ? await $fetch('/api/geo/schools', { query: { municipality: m } }) : []
})
function addRule() {
  const school = schools.value.find((s) => String(s.id) === add.school)
  rules.value.push({
    schoolId: school?.id ?? null,
    schoolName: school?.name ?? null,
    municipality: municipalities.value.find((m) => m.code === add.municipality)?.name ?? null,
    grade: add.grade ? Number(add.grade) : null,
  })
  add.grade = ''
}
const message = ref<{ ok: boolean; text: string } | null>(null)
async function save() {
  message.value = null
  try {
    await $fetch(`/api/admin/content/${props.kind}/${props.contentKey}/audience`, { method: 'PUT', body: { rules: rules.value.map((r) => ({ schoolId: r.schoolId, grade: r.grade })) } })
    message.value = { ok: true, text: rules.value.length ? 'Público guardado: solo lo verán esos colegios o grados.' : 'Guardado: ahora lo ven todos.' }
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 10px">
    <p class="adm-muted">
      Si no agregas reglas, lo ven <strong>todos</strong>. Con reglas, solo lo ven quienes coinciden con alguna.
      <strong>Por colegio</strong>: el colegio se confirma con los grupos, no con el perfil. Lo ven los estudiantes que
      están en un grupo de un docente de ese colegio y los docentes con grupos de ese colegio (para asignarlo).
    </p>
    <ul v-if="rules.length" style="display: flex; flex-direction: column; gap: 4px">
      <li v-for="(r, i) in rules" :key="i" class="adm-row" style="align-items: center; gap: 8px">
        <span class="adm-badge">{{ r.schoolName ? `${r.schoolName}${r.municipality ? ` (${r.municipality})` : ''}` : 'Cualquier colegio' }}</span>
        <span class="adm-badge">{{ r.grade ? `${r.grade}.º grado` : 'Cualquier grado' }}</span>
        <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="rules.splice(i, 1)">Quitar</button>
      </li>
    </ul>
    <p v-else class="adm-badge ok" style="align-self: flex-start">Visible para todos</p>
    <div class="adm-row">
      <select v-model="add.department" aria-label="Departamento"><option value="">Departamento…</option><option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option></select>
      <select v-model="add.municipality" :disabled="!add.department" aria-label="Municipio"><option value="">Municipio…</option><option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option></select>
      <select v-model="add.school" :disabled="!add.municipality" aria-label="Colegio" style="max-width: 300px"><option value="">Colegio (cualquiera)</option><option v-for="s in schools" :key="s.id" :value="String(s.id)">{{ s.name }}</option></select>
      <select v-model="add.grade" aria-label="Grado"><option value="">Grado (cualquiera)</option><option v-for="g in 11" :key="g" :value="String(g)">{{ g }}.º</option></select>
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="!add.school && !add.grade" @click="addRule">Agregar regla</button>
    </div>
    <div class="adm-row" style="align-items: center">
      <button type="button" class="adm-btn" @click="save">Guardar público</button>
      <span v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'">{{ message.text }}</span>
    </div>
  </div>
</template>
