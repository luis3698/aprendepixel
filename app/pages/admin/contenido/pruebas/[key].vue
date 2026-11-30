<script setup lang="ts">
/** Editor de pruebas independientes (diagnósticos y simulacros). Las nuevas empiezan sin publicar. */
definePageMeta({ layout: 'admin', middleware: 'admin' })

type Test = {
  key: string
  type: 'diagnostic' | 'mock_exam'
  title: string
  description: string
  minGrade: number
  maxGrade: number
  timeLimitSeconds?: number
  passingScorePct: number
  questions: EditableQuestion[]
  isPublished?: boolean
}
const route = useRoute()
const isNew = route.params.key === 'nuevo'
const key = String(route.params.key)
useSeoMeta({ title: isNew ? 'Nueva prueba · Administración' : `Prueba ${key} · Administración`, robots: 'noindex' })

const test = ref<Test>({ key: '', type: 'mock_exam', title: '', description: '', minGrade: 10, maxGrade: 11, timeLimitSeconds: 1800, passingScorePct: 0, questions: [] })
if (!isNew) {
  const res = await useRequestFetch()<{ data: Test }>(`/api/admin/content/tests/${key}`).catch(() => null)
  if (!res) throw createError({ statusCode: 404, statusMessage: 'Prueba no encontrada', fatal: true })
  test.value = res.data
}
const published = ref(!!test.value.isPublished)
const { data: competencies } = await useFetch<{ code: string; name: string; area: string }[]>('/api/admin/competencies', { default: () => [] })
const minutes = computed({
  get: () => (test.value.timeLimitSeconds ? Math.round(test.value.timeLimitSeconds / 60) : 0),
  set: (v: number) => (test.value.timeLimitSeconds = v > 0 ? v * 60 : undefined),
})

const saving = ref(false)
const result = ref<{ ok: boolean; text: string; issues?: string[] } | null>(null)
function payload() {
  const t = structuredClone(toRaw(test.value)) as Test
  delete t.isPublished
  t.questions = t.questions.map(cleanQuestion)
  return JSON.parse(JSON.stringify(t))
}
async function save() {
  saving.value = true
  result.value = null
  try {
    if (isNew) {
      const r = await $fetch<{ key: string }>('/api/admin/content/tests', { method: 'POST', body: payload() })
      await navigateTo(`/admin/contenido/pruebas/${r.key}?creada=1`)
      return
    }
    await $fetch(`/api/admin/content/tests/${key}`, { method: 'PUT', body: payload() })
    result.value = { ok: true, text: 'Prueba guardada.' }
  } catch (e) {
    result.value = { ok: false, text: apiError(e).message, issues: (e as { data?: { data?: { issues?: string[] } } }).data?.data?.issues }
  } finally {
    saving.value = false
  }
}
async function togglePublish() {
  result.value = null
  try {
    await $fetch(`/api/admin/content/tests/${key}/publish`, { method: 'PATCH', body: { published: !published.value } })
    published.value = !published.value
    result.value = { ok: true, text: published.value ? 'Prueba publicada.' : 'Prueba retirada (ya no la ven los estudiantes).' }
  } catch (e) {
    result.value = { ok: false, text: apiError(e).message }
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 18px">
    <NuxtLink to="/admin/contenido?tab=tests" class="adm-muted">← Contenido</NuxtLink>
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>{{ isNew ? 'Nueva prueba' : test.title }}</h1>
        <p v-if="!isNew"><span class="adm-badge" :class="published ? 'ok' : 'warn'">{{ published ? 'Publicada' : 'Sin publicar' }}</span></p>
      </div>
      <div class="adm-row">
        <button v-if="!isNew" type="button" class="adm-btn adm-btn-ghost" @click="togglePublish">{{ published ? 'Retirar' : 'Publicar' }}</button>
        <button type="button" class="adm-btn" :disabled="saving" @click="save">{{ saving ? 'Guardando…' : isNew ? 'Crear prueba' : 'Guardar cambios' }}</button>
      </div>
    </div>
    <p v-if="route.query.creada" class="adm-alert ok">Prueba creada sin publicar. Revísala y pulsa «Publicar» cuando esté lista.</p>
    <div v-if="result" class="adm-alert" :class="result.ok ? 'ok' : 'error'" role="alert">
      {{ result.text }}
      <ul v-if="result.issues" style="margin-top: 6px; list-style: disc; padding-left: 20px"><li v-for="(i, k) in result.issues" :key="k">{{ i }}</li></ul>
    </div>

    <div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 18px; align-items: start" class="adm-editor-grid">
      <div class="adm-field" style="gap: 18px">
        <section class="adm-card adm-field" style="gap: 12px">
          <h2>Datos generales</h2>
          <div class="adm-row">
            <div class="adm-field" style="flex: 2; min-width: 240px"><label for="t-title">Título</label><input id="t-title" v-model="test.title" class="adm-input" @input="isNew && (test.key = slugify(test.title, 58))"></div>
            <div class="adm-field" style="flex: 1; min-width: 180px"><label for="t-key">Clave</label><input id="t-key" v-model="test.key" class="adm-input" :disabled="!isNew"></div>
          </div>
          <div class="adm-field"><label for="t-desc">Descripción (Markdown; aclara que es una prueba de práctica no oficial)</label><textarea id="t-desc" v-model="test.description" rows="3" /></div>
          <div class="adm-row">
            <div class="adm-field"><label for="t-type">Tipo</label><select id="t-type" v-model="test.type"><option value="mock_exam">Simulacro</option><option value="diagnostic">Diagnóstico</option></select></div>
            <div class="adm-field"><label for="t-min">Desde el grado</label><select id="t-min" v-model.number="test.minGrade"><option v-for="g in 11" :key="g" :value="g">{{ g }}.º</option></select></div>
            <div class="adm-field"><label for="t-max">Hasta el grado</label><select id="t-max" v-model.number="test.maxGrade"><option v-for="g in 11" :key="g" :value="g">{{ g }}.º</option></select></div>
            <div class="adm-field"><label for="t-time">Tiempo (minutos, 0 = sin límite)</label><input id="t-time" v-model.number="minutes" type="number" min="0" max="240" class="adm-input" style="width: 110px"></div>
          </div>
        </section>
        <section class="adm-card adm-field" style="gap: 10px">
          <h2>Preguntas ({{ test.questions.length }}) <span class="adm-muted" style="font-weight: 400">· mínimo 5; cada una con su competencia</span></h2>
          <AdminQuestionList v-model="test.questions" :competencies="competencies ?? []" require-competency />
        </section>
        <div class="adm-row"><button type="button" class="adm-btn" :disabled="saving" @click="save">{{ saving ? 'Guardando…' : isNew ? 'Crear prueba' : 'Guardar cambios' }}</button></div>
      </div>
      <aside class="adm-field" style="gap: 18px">
        <section v-if="!isNew" class="adm-card adm-field"><h2>¿Quién la ve?</h2><AdminAudienceEditor kind="tests" :content-key="key" /></section>
        <section v-else class="adm-card adm-muted">Después de crearla podrás publicarla y limitarla a ciertos colegios o grados.</section>
      </aside>
    </div>
  </div>
</template>
