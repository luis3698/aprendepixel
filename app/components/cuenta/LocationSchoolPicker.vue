<script setup lang="ts">
/** Selector en cascada departamento → municipio → colegio, con búsqueda y "No encuentro mi colegio". */
const municipalityCode = defineModel<string | null>('municipality', { default: null })
const schoolId = defineModel<number | null>('school', { default: null })
const props = withDefaults(defineProps<{ initialDepartment?: string | null; initialSchoolName?: string | null; legend?: string }>(), {
  initialDepartment: null,
  initialSchoolName: null,
  legend: '¿Dónde estudias?',
})
/** Nombre del colegio elegido, visible aunque no esté en los resultados actuales de búsqueda. */
const selectedName = ref<string | null>(schoolId.value ? props.initialSchoolName : null)
watch(schoolId, (id) => {
  const found = schools.value.find((s) => s.id === id)
  if (found) selectedName.value = found.name
  else if (!id) selectedName.value = null
})
const uid = useId()

type Option = { code: string; name: string }
type School = { id: number; name: string; sector: 'oficial' | 'privado' | null }

const department = ref<string>(props.initialDepartment ?? (municipalityCode.value?.slice(0, 2) ?? ''))
const { data: departments } = await useFetch<Option[]>('/api/geo/departments', { default: () => [] })
const municipalities = ref<Option[]>([])
const schools = ref<School[]>([])
const search = ref('')
const loadingSchools = ref(false)
const notFound = ref(false)
const request = reactive({ name: '', sent: false, error: '' })

async function loadMunicipalities() {
  municipalities.value = department.value
    ? await $fetch<Option[]>('/api/geo/municipalities', { query: { department: department.value } })
    : []
}

let timer: ReturnType<typeof setTimeout> | undefined
async function loadSchools() {
  if (!municipalityCode.value) {
    schools.value = []
    return
  }
  loadingSchools.value = true
  try {
    schools.value = await $fetch<School[]>('/api/geo/schools', { query: { municipality: municipalityCode.value, q: search.value } })
  } finally {
    loadingSchools.value = false
  }
}

watch(department, async (v, old) => {
  if (old !== undefined && v !== old) {
    municipalityCode.value = null
    schoolId.value = null
  }
  await loadMunicipalities()
})
watch(municipalityCode, () => {
  schoolId.value = null
  search.value = ''
  notFound.value = false
  loadSchools()
})
watch(search, () => {
  clearTimeout(timer)
  timer = setTimeout(loadSchools, 250)
})

onMounted(async () => {
  if (department.value) await loadMunicipalities()
  if (municipalityCode.value) await loadSchools()
})

async function sendRequest() {
  request.error = ''
  if (request.name.trim().length < 3) {
    request.error = 'Escribe el nombre del colegio.'
    return
  }
  try {
    await $fetch('/api/profile/school-request', { method: 'POST', body: { name: request.name, municipalityCode: municipalityCode.value } })
    request.sent = true
  } catch (e) {
    request.error = apiError(e).message
  }
}

const selectClass = 'min-h-12 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent'
</script>

<template>
  <fieldset class="flex flex-col gap-4">
    <legend class="mb-2 text-lg font-bold">{{ legend }}</legend>
    <p class="-mt-2 text-sm text-muted">Opcional. Sirve para recomendarte contenido y para los filtros de puntajes.</p>

    <div class="flex flex-col gap-1.5">
      <label :for="`${uid}-dep`" class="font-bold">Departamento</label>
      <select :id="`${uid}-dep`" v-model="department" :class="selectClass">
        <option value="">Elige un departamento</option>
        <option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option>
      </select>
    </div>

    <div class="flex flex-col gap-1.5">
      <label :for="`${uid}-mun`" class="font-bold">Municipio</label>
      <select :id="`${uid}-mun`" v-model="municipalityCode" :class="selectClass" :disabled="!department">
        <option :value="null">{{ department ? 'Elige un municipio' : 'Primero elige el departamento' }}</option>
        <option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option>
      </select>
    </div>

    <div v-if="municipalityCode" class="flex flex-col gap-2">
      <label :for="`${uid}-q`" class="font-bold">Colegio</label>
      <p v-if="schoolId && selectedName" class="rounded border-2 border-accent/60 bg-accent/10 px-3 py-2 text-sm" aria-live="polite">
        Seleccionado: <strong>{{ selectedName }}</strong>
        <button type="button" class="ml-2 underline" @click="schoolId = null">Quitar</button>
      </p>
      <input :id="`${uid}-q`" v-model="search" type="search" placeholder="Busca por nombre" :class="selectClass" :aria-describedby="`${uid}-help`">
      <p :id="`${uid}-help`" class="text-sm text-muted" aria-live="polite">
        {{ loadingSchools ? 'Buscando…' : `${schools.length}${schools.length === 50 ? '+' : ''} resultados` }}
      </p>
      <div role="radiogroup" aria-label="Resultados de colegios" class="flex max-h-64 flex-col gap-1 overflow-y-auto rounded border-2 border-border p-1">
        <label
          v-for="s in schools"
          :key="s.id"
          class="flex cursor-pointer items-start gap-3 rounded px-3 py-2 hover:bg-surface-2"
          :class="schoolId === s.id && 'bg-accent/15'"
        >
          <input v-model="schoolId" type="radio" name="school" :value="s.id" :aria-label="s.name" class="mt-1 accent-[var(--color-accent)]">
          <span>
            {{ s.name }}
            <span class="block text-xs text-muted">{{ s.sector === 'oficial' ? 'Oficial' : 'Privado' }}</span>
          </span>
        </label>
        <p v-if="!loadingSchools && !schools.length" class="px-3 py-2 text-sm text-muted">No hay resultados con esa búsqueda.</p>
      </div>

      <button type="button" class="self-start text-sm underline" @click="notFound = !notFound; schoolId = null">
        No encuentro mi colegio
      </button>
      <div v-if="notFound" class="flex flex-col gap-3 rounded border-2 border-dashed border-border p-4">
        <UiAlert v-if="request.sent" tone="success">Gracias. Revisaremos la solicitud; mientras tanto puedes estudiar normalmente.</UiAlert>
        <template v-else>
          <UiField v-model="request.name" label="Nombre del colegio" :required="false" :error="request.error" />
          <button type="button" class="btn btn-secondary self-start" @click="sendRequest">Enviar solicitud</button>
        </template>
      </div>
    </div>
  </fieldset>
</template>
