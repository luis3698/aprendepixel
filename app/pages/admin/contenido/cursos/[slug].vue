<script setup lang="ts">
/**
 * Editor de cursos del sitio de administración (crear y editar). Usa el mismo formato de los archivos
 * de content/; el servidor lo valida con el mismo esquema. Los cursos nuevos empiezan en borrador.
 */
definePageMeta({ layout: 'admin', middleware: 'admin' })

type Assess = { title: string; passingScorePct: number; timeLimitSeconds?: number; questions: EditableQuestion[] }
type Lesson = { key: string; title: string; minutes: number; content: string; practice: EditableQuestion[] }
type Mod = { key: string; title: string; summary?: string; lessons: Lesson[]; quiz?: Assess }
type Course = {
  slug: string
  title: string
  summary: string
  description: string
  area: string
  grades: number[]
  difficulty: number
  estimatedMinutes: number
  author: string
  license: string
  version: string
  reviewedAt: string
  status?: string
  competencies: string[]
  prerequisites: string[]
  objectives: string[]
  glossary: { term: string; definition: string }[]
  modules: Mod[]
  finalExam?: Assess
}

const route = useRoute()
const isNew = route.params.slug === 'nuevo'
const slug = String(route.params.slug)
useSeoMeta({ title: isNew ? 'Nuevo curso · Administración' : `Curso ${slug} · Administración`, robots: 'noindex' })

const today = new Date().toISOString().slice(0, 10)
const blank = (): Course => ({
  slug: '',
  title: '',
  summary: '',
  description: '',
  area: 'matematicas',
  grades: [],
  difficulty: 2,
  estimatedMinutes: 60,
  author: 'Equipo AprendePixel',
  license: 'Todos los derechos reservados',
  version: '1.0.0',
  reviewedAt: today,
  competencies: [],
  prerequisites: [],
  objectives: [''],
  glossary: [],
  modules: [{ key: 'modulo-1', title: 'Módulo 1', lessons: [{ key: 'leccion-1', title: 'Lección 1', minutes: 10, content: '', practice: [] }] }],
})

const course = ref<Course>(blank())
const managed = ref(false)
if (!isNew) {
  const res = await useRequestFetch()<{ data: Course; managedByPanel: boolean }>(`/api/admin/content/courses/${slug}`).catch(() => null)
  if (!res) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado', fatal: true })
  course.value = res.data
  managed.value = res.managedByPanel
}
const { data: competencies } = await useFetch<{ code: string; name: string; area: string }[]>('/api/admin/competencies', { default: () => [] })
const { data: allContent } = await useFetch<{ courses: { slug: string; title: string }[] }>('/api/admin/content')
const areaComps = computed(() => (competencies.value ?? []).filter((c) => c.area === course.value.area))

const objectivesText = computed({ get: () => course.value.objectives.join('\n'), set: (v: string) => (course.value.objectives = v.split('\n')) })
const toggleGrade = (g: number) => {
  const set = new Set(course.value.grades)
  if (set.has(g)) set.delete(g)
  else set.add(g)
  course.value.grades = [...set].sort((a, b) => a - b)
}
const toggleComp = (code: string) => {
  const list = course.value.competencies
  const i = list.indexOf(code)
  if (i >= 0) list.splice(i, 1)
  else list.push(code)
}

/** Todas las claves de preguntas del curso (deben ser únicas). */
const allQuestionKeys = computed(() =>
  course.value.modules.flatMap((m) => [...m.lessons.flatMap((l) => l.practice.map((q) => q.key)), ...(m.quiz?.questions.map((q) => q.key) ?? [])]).concat(course.value.finalExam?.questions.map((q) => q.key) ?? []),
)

function addModule() {
  const n = course.value.modules.length + 1
  const key = uniqueKey(`modulo-${n}`, course.value.modules.map((m) => m.key))
  const lessonKeys = course.value.modules.flatMap((m) => m.lessons.map((l) => l.key))
  course.value.modules.push({ key, title: `Módulo ${n}`, lessons: [{ key: uniqueKey(`leccion-${lessonKeys.length + 1}`, lessonKeys), title: 'Lección nueva', minutes: 10, content: '', practice: [] }] })
}
function addLesson(m: Mod) {
  const lessonKeys = course.value.modules.flatMap((x) => x.lessons.map((l) => l.key))
  m.lessons.push({ key: uniqueKey(`leccion-${lessonKeys.length + 1}`, lessonKeys), title: 'Lección nueva', minutes: 10, content: '', practice: [] })
}
const newAssess = (title: string): Assess => ({ title, passingScorePct: 60, questions: [] })

// ── JSON avanzado ──
const jsonMode = ref(false)
const jsonText = ref('')
const jsonError = ref('')
function openJson() {
  jsonText.value = JSON.stringify(course.value, null, 2)
  jsonMode.value = true
}
function applyJson() {
  try {
    course.value = JSON.parse(jsonText.value)
    jsonMode.value = false
    jsonError.value = ''
  } catch {
    jsonError.value = 'El JSON no es válido.'
  }
}

// ── Guardar ──
const saving = ref(false)
const result = ref<{ ok: boolean; text: string; issues?: string[] } | null>(null)
const review = ref<{ refresh: () => Promise<void> } | null>(null)
function payload() {
  const c = structuredClone(toRaw(course.value)) as Course
  delete c.status
  c.objectives = c.objectives.map((o) => o.trim()).filter(Boolean)
  c.glossary = c.glossary.filter((g) => g.term.trim() && g.definition.trim())
  const clean = (a?: Assess) => (a ? { ...a, questions: a.questions.map(cleanQuestion) } : undefined)
  c.modules = c.modules.map((m) => ({
    ...m,
    ...(m.summary?.trim() ? {} : { summary: undefined }),
    lessons: m.lessons.map((l) => ({ ...l, practice: l.practice.map(cleanQuestion) })),
    quiz: clean(m.quiz),
  }))
  c.finalExam = clean(c.finalExam)
  return JSON.parse(JSON.stringify(c))
}
async function save() {
  saving.value = true
  result.value = null
  try {
    if (isNew) {
      const r = await $fetch<{ slug: string }>('/api/admin/content/courses', { method: 'POST', body: payload() })
      await navigateTo(`/admin/contenido/cursos/${r.slug}?creado=1`)
      return
    }
    await $fetch(`/api/admin/content/courses/${slug}`, { method: 'PUT', body: payload() })
    managed.value = true
    result.value = { ok: true, text: 'Curso guardado.' }
    await review.value?.refresh()
  } catch (e) {
    const err = e as { data?: { data?: { issues?: string[] } } }
    result.value = { ok: false, text: apiError(e).message, issues: err.data?.data?.issues }
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 18px">
    <NuxtLink to="/admin/contenido" class="adm-muted">← Contenido</NuxtLink>
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>{{ isNew ? 'Nuevo curso' : course.title }}</h1>
        <p class="adm-muted">
          <template v-if="isNew">Empieza en borrador; para publicarlo, envíalo a revisión.</template>
          <template v-else>{{ managed ? 'Se administra desde este panel.' : 'Viene de los archivos de content/. Si lo guardas aquí, pasa a administrarse desde el panel.' }}</template>
        </p>
      </div>
      <div class="adm-row">
        <a v-if="!isNew" :href="`/cursos/${slug}`" target="_blank" class="adm-btn adm-btn-ghost">Ver como estudiante</a>
        <button type="button" class="adm-btn adm-btn-ghost" @click="jsonMode ? (jsonMode = false) : openJson()">{{ jsonMode ? 'Volver al formulario' : 'Editar como JSON' }}</button>
        <button type="button" class="adm-btn" :disabled="saving || jsonMode" @click="save">{{ saving ? 'Guardando…' : isNew ? 'Crear curso' : 'Guardar cambios' }}</button>
      </div>
    </div>
    <p v-if="route.query.creado" class="adm-alert ok">Curso creado en borrador.</p>
    <div v-if="result" class="adm-alert" :class="result.ok ? 'ok' : 'error'" role="alert">
      {{ result.text }}
      <ul v-if="result.issues" style="margin-top: 6px; list-style: disc; padding-left: 20px">
        <li v-for="(i, k) in result.issues" :key="k">{{ i }}</li>
      </ul>
    </div>

    <section v-if="jsonMode" class="adm-card adm-field">
      <p class="adm-muted">Formato de content/courses/&lt;slug&gt;/course.json; cada lección lleva su texto en «content».</p>
      <textarea v-model="jsonText" rows="30" style="font-family: monospace; font-size: 0.85rem" aria-label="JSON del curso" />
      <p v-if="jsonError" class="adm-alert error">{{ jsonError }}</p>
      <button type="button" class="adm-btn" style="align-self: flex-start" @click="applyJson">Aplicar al formulario</button>
    </section>

    <template v-else>
      <div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 18px; align-items: start" class="adm-editor-grid">
        <div class="adm-field" style="gap: 18px">
          <!-- Datos generales -->
          <section class="adm-card adm-field" style="gap: 12px">
            <h2>Datos generales</h2>
            <div class="adm-row">
              <div class="adm-field" style="flex: 2; min-width: 240px"><label for="c-title">Título</label><input id="c-title" v-model="course.title" class="adm-input" @input="isNew && (course.slug = slugify(course.title, 100))"></div>
              <div class="adm-field" style="flex: 1; min-width: 200px"><label for="c-slug">Identificador (slug)</label><input id="c-slug" v-model="course.slug" class="adm-input" :disabled="!isNew"></div>
            </div>
            <div class="adm-field"><label for="c-sum">Resumen (10–300 caracteres)</label><input id="c-sum" v-model="course.summary" class="adm-input" maxlength="300"></div>
            <div class="adm-field"><label for="c-desc">Descripción (Markdown)</label><textarea id="c-desc" v-model="course.description" rows="3" /></div>
            <div class="adm-row">
              <div class="adm-field"><label for="c-area">Área</label><select id="c-area" v-model="course.area"><option v-for="a in AREA_OPTIONS" :key="a.value" :value="a.value">{{ a.label }}</option></select></div>
              <div class="adm-field"><label for="c-diff">Dificultad</label><select id="c-diff" v-model.number="course.difficulty"><option v-for="d in 5" :key="d" :value="d">{{ d }}</option></select></div>
              <div class="adm-field"><label for="c-min">Minutos estimados</label><input id="c-min" v-model.number="course.estimatedMinutes" type="number" min="5" class="adm-input" style="width: 110px"></div>
              <div class="adm-field"><label for="c-ver">Versión</label><input id="c-ver" v-model="course.version" class="adm-input" style="width: 90px"></div>
              <div class="adm-field"><label for="c-rev">Fecha de revisión</label><input id="c-rev" v-model="course.reviewedAt" type="date" class="adm-input"></div>
            </div>
            <fieldset class="adm-field">
              <legend style="font-weight: 500">Grados</legend>
              <div class="adm-row" style="gap: 10px">
                <label v-for="g in 11" :key="g" style="font-weight: 400"><input type="checkbox" :checked="course.grades.includes(g)" @change="toggleGrade(g)"> {{ g }}.º</label>
              </div>
            </fieldset>
            <fieldset class="adm-field">
              <legend style="font-weight: 500">Competencias del área</legend>
              <div class="adm-field" style="gap: 2px">
                <label v-for="c in areaComps" :key="c.code" style="font-weight: 400"><input type="checkbox" :checked="course.competencies.includes(c.code)" @change="toggleComp(c.code)"> {{ c.code }} · {{ c.name }}</label>
              </div>
            </fieldset>
            <div class="adm-field"><label for="c-obj">Objetivos de aprendizaje (uno por línea)</label><textarea id="c-obj" v-model="objectivesText" rows="3" /></div>
            <div class="adm-row">
              <div class="adm-field" style="flex: 1"><label for="c-author">Autor</label><input id="c-author" v-model="course.author" class="adm-input"></div>
              <div class="adm-field" style="flex: 1"><label for="c-lic">Licencia</label><input id="c-lic" v-model="course.license" class="adm-input"></div>
              <div class="adm-field" style="flex: 1">
                <label for="c-pre">Prerrequisitos</label>
                <select id="c-pre" v-model="course.prerequisites" multiple size="3">
                  <option v-for="c in allContent?.courses.filter((x) => x.slug !== course.slug)" :key="c.slug" :value="c.slug">{{ c.title }}</option>
                </select>
              </div>
            </div>
            <details>
              <summary style="cursor: pointer; font-weight: 500">Glosario ({{ course.glossary.length }})</summary>
              <div class="adm-field" style="gap: 6px; margin-top: 8px">
                <div v-for="(g, i) in course.glossary" :key="i" class="adm-row" style="align-items: center">
                  <input v-model="g.term" class="adm-input" placeholder="Término" style="width: 180px" :aria-label="`Término ${i + 1}`">
                  <input v-model="g.definition" class="adm-input" placeholder="Definición" style="flex: 1" :aria-label="`Definición ${i + 1}`">
                  <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="course.glossary.splice(i, 1)">Quitar</button>
                </div>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" @click="course.glossary.push({ term: '', definition: '' })">+ Término</button>
              </div>
            </details>
          </section>

          <!-- Módulos y lecciones -->
          <section v-for="(m, mi) in course.modules" :key="mi" class="adm-card adm-field" style="gap: 12px">
            <div class="adm-row" style="align-items: center; justify-content: space-between">
              <h2>Módulo {{ mi + 1 }}</h2>
              <div class="adm-row">
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="mi === 0" @click="moveItem(course.modules, mi, -1)">↑</button>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="mi === course.modules.length - 1" @click="moveItem(course.modules, mi, 1)">↓</button>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" :disabled="course.modules.length <= 1" @click="course.modules.splice(mi, 1)">Quitar módulo</button>
              </div>
            </div>
            <div class="adm-row">
              <div class="adm-field" style="flex: 2"><label :for="`m-${mi}-t`">Título</label><input :id="`m-${mi}-t`" v-model="m.title" class="adm-input"></div>
              <div class="adm-field" style="flex: 1"><label :for="`m-${mi}-k`">Clave</label><input :id="`m-${mi}-k`" v-model="m.key" class="adm-input"></div>
            </div>
            <div v-for="(l, li) in m.lessons" :key="li" style="border: 1px solid #e1e4e8; border-radius: 6px; padding: 12px" class="adm-field">
              <div class="adm-row" style="align-items: flex-end">
                <div class="adm-field" style="flex: 2"><label :for="`l-${mi}-${li}-t`">Lección {{ mi + 1 }}.{{ li + 1 }}</label><input :id="`l-${mi}-${li}-t`" v-model="l.title" class="adm-input"></div>
                <div class="adm-field" style="flex: 1"><label :for="`l-${mi}-${li}-k`">Clave</label><input :id="`l-${mi}-${li}-k`" v-model="l.key" class="adm-input"></div>
                <div class="adm-field"><label :for="`l-${mi}-${li}-m`">Minutos</label><input :id="`l-${mi}-${li}-m`" v-model.number="l.minutes" type="number" min="1" class="adm-input" style="width: 80px"></div>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="li === 0" @click="moveItem(m.lessons, li, -1)">↑</button>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="li === m.lessons.length - 1" @click="moveItem(m.lessons, li, 1)">↓</button>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" :disabled="m.lessons.length <= 1" @click="m.lessons.splice(li, 1)">Quitar</button>
              </div>
              <details :open="isNew">
                <summary style="cursor: pointer">Contenido de la lección (Markdown) · {{ l.content.length }} caracteres</summary>
                <textarea v-model="l.content" rows="12" style="width: 100%; margin-top: 6px; font-family: monospace; font-size: 0.85rem" :aria-label="`Contenido de la lección ${l.title}`" />
              </details>
              <details>
                <summary style="cursor: pointer">Preguntas de práctica ({{ l.practice.length }})</summary>
                <div style="margin-top: 8px"><AdminQuestionList v-model="l.practice" :competencies="competencies ?? []" :area="course.area" :taken-keys="allQuestionKeys" /></div>
              </details>
            </div>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" style="align-self: flex-start" @click="addLesson(m)">+ Lección</button>
            <div style="border-top: 1px solid #eef0f2; padding-top: 10px" class="adm-field">
              <label style="font-weight: 400"><input type="checkbox" :checked="!!m.quiz" @change="m.quiz = m.quiz ? undefined : newAssess(`Reto del módulo: ${m.title}`)"> Reto del módulo (evaluación al final)</label>
              <template v-if="m.quiz">
                <div class="adm-row">
                  <div class="adm-field" style="flex: 1"><label :for="`q-${mi}-t`">Título del reto</label><input :id="`q-${mi}-t`" v-model="m.quiz.title" class="adm-input"></div>
                  <div class="adm-field"><label :for="`q-${mi}-p`">% para aprobar</label><input :id="`q-${mi}-p`" v-model.number="m.quiz.passingScorePct" type="number" min="0" max="100" class="adm-input" style="width: 90px"></div>
                </div>
                <AdminQuestionList v-model="m.quiz.questions" :competencies="competencies ?? []" :area="course.area" :taken-keys="allQuestionKeys" />
              </template>
            </div>
          </section>
          <button type="button" class="adm-btn adm-btn-ghost" style="align-self: flex-start" @click="addModule">+ Módulo</button>

          <section class="adm-card adm-field">
            <label style="font-weight: 500"><input type="checkbox" :checked="!!course.finalExam" @change="course.finalExam = course.finalExam ? undefined : newAssess(`Evaluación final: ${course.title}`)"> Evaluación final del curso</label>
            <template v-if="course.finalExam">
              <div class="adm-row">
                <div class="adm-field" style="flex: 1"><label for="f-t">Título</label><input id="f-t" v-model="course.finalExam.title" class="adm-input"></div>
                <div class="adm-field"><label for="f-p">% para aprobar</label><input id="f-p" v-model.number="course.finalExam.passingScorePct" type="number" min="0" max="100" class="adm-input" style="width: 90px"></div>
              </div>
              <AdminQuestionList v-model="course.finalExam.questions" :competencies="competencies ?? []" :area="course.area" :taken-keys="allQuestionKeys" />
            </template>
          </section>
          <div class="adm-row"><button type="button" class="adm-btn" :disabled="saving" @click="save">{{ saving ? 'Guardando…' : isNew ? 'Crear curso' : 'Guardar cambios' }}</button></div>
        </div>

        <aside class="adm-field" style="gap: 18px; position: sticky; top: 16px">
          <section v-if="!isNew" class="adm-card adm-field"><h2>Revisión y publicación</h2><AdminCourseReview ref="review" :slug="slug" /></section>
          <section v-if="!isNew" class="adm-card adm-field"><h2>¿Quién lo ve?</h2><AdminAudienceEditor kind="courses" :content-key="slug" /></section>
          <section v-else class="adm-card adm-muted">Después de crearlo podrás enviarlo a revisión, publicarlo y limitarlo a ciertos colegios o grados.</section>
        </aside>
      </div>
    </template>
  </div>
</template>

<style>
@media (max-width: 1100px) {
  .adm-editor-grid {
    grid-template-columns: 1fr !important;
  }
}
</style>
