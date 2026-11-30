<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Filtros en cascada del panel: departamento → municipio → colegio, y grado. */
const model = defineModel<AdminFilterValue>({ required: true })

const { data: departments } = await useFetch<{ code: string; name: string }[]>('/api/geo/departments')
const municipalities = ref<{ code: string; name: string }[]>([])
const schools = ref<{ id: number; name: string }[]>([])

watch(
  () => model.value.department,
  async (dep, old) => {
    if (old !== undefined && dep !== old) model.value = { ...model.value, municipality: '', school: '' }
    municipalities.value = dep ? await $fetch<{ code: string; name: string }[]>('/api/geo/municipalities', { query: { department: dep } }) : []
  },
  { immediate: true },
)
watch(
  () => model.value.municipality,
  async (mun, old) => {
    if (old !== undefined && mun !== old) model.value = { ...model.value, school: '' }
    schools.value = mun ? await $fetch<{ id: number; name: string }[]>('/api/geo/schools', { query: { municipality: mun } }) : []
  },
  { immediate: true },
)
const set = (k: keyof AdminFilterValue, v: string) => (model.value = { ...model.value, [k]: v })
</script>

<template>
  <div class="adm-row">
    <div class="adm-field">
      <label for="f-dep">Departamento</label>
      <select id="f-dep" :value="model.department" @change="set('department', ($event.target as HTMLSelectElement).value)">
        <option value="">Todos</option>
        <option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option>
      </select>
    </div>
    <div class="adm-field">
      <label for="f-mun">Municipio</label>
      <select id="f-mun" :value="model.municipality" :disabled="!model.department" @change="set('municipality', ($event.target as HTMLSelectElement).value)">
        <option value="">Todos</option>
        <option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option>
      </select>
    </div>
    <div class="adm-field" style="min-width: 220px; max-width: 360px">
      <label for="f-sch">Colegio</label>
      <select id="f-sch" :value="model.school" :disabled="!model.municipality" @change="set('school', ($event.target as HTMLSelectElement).value)">
        <option value="">Todos</option>
        <option v-for="s in schools" :key="s.id" :value="String(s.id)">{{ s.name }}</option>
      </select>
    </div>
    <div class="adm-field">
      <label for="f-grade">Grado</label>
      <select id="f-grade" :value="model.grade" @change="set('grade', ($event.target as HTMLSelectElement).value)">
        <option value="">Todos</option>
        <option v-for="g in 11" :key="g" :value="String(g)">{{ g }}.º</option>
      </select>
    </div>
    <button v-if="model.department || model.grade" type="button" class="adm-btn adm-btn-ghost" @click="model = { department: '', municipality: '', school: '', grade: '' }">Quitar filtros</button>
  </div>
</template>
