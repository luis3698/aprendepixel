<script setup lang="ts">
/** Banco de preguntas: buscar y filtrar las preguntas, ver sus estadísticas y reutilizarlas en diagnósticos y simulacros. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Banco de preguntas · Administración', robots: 'noindex' })

type Item = { id: string; key: string; type: string; difficulty: number; stem: string; area: string | null; competency: string | null; uses: number; answered: number; correct_pct: number | null }
type List = { total: number; page: number; hasMore: boolean; items: Item[]; areas: { code: string; name: string }[]; tests: { key: string; title: string; type: string }[] }
type Detail = {
  key: string
  data: Record<string, unknown> & { type: string; options?: { key: string; label: string; correct: boolean }[]; answer?: boolean; pairs?: { left: string; right: string }[]; items?: { label: string }[]; value?: number; tolerance?: number; unit?: string; accepted?: string[] }
  html: { stem: string; explanation: string; hint: string | null } | null
  usage: { type: string; title: string; course: string | null; course_slug: string | null; test_key: string | null }[]
  stats: { answered: number; correct: number }
}

const TYPES: Record<string, string> = { single_choice: 'Selección única', multi_choice: 'Selección múltiple', true_false: 'Verdadero / falso', matching: 'Emparejar', ordering: 'Ordenar', numeric: 'Numérica', short_text: 'Respuesta corta' }
const USES: Record<string, string> = { practice: 'Práctica de lección', module_quiz: 'Reto de módulo', final_exam: 'Evaluación final', diagnostic: 'Diagnóstico', mock_exam: 'Simulacro' }

const q = ref('')
const area = ref('')
const type = ref('')
const difficulty = ref('')
const sort = ref<'recent' | 'hardest' | 'most_answered'>('recent')
const page = ref(1)
const dq = refDebounced(q, 350)
const query = computed(() => ({ q: dq.value || undefined, area: area.value || undefined, type: type.value || undefined, difficulty: difficulty.value || undefined, sort: sort.value, page: page.value }))
watch([dq, area, type, difficulty, sort], () => (page.value = 1))
const { data, pending, error } = await useFetch<List>('/api/admin/questions', { query })

const selected = ref<string | null>(null)
const detail = ref<Detail | null>(null)
const testKey = ref('')
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
async function open(id: string) {
  selected.value = id
  detail.value = null
  msg.value = null
  try {
    detail.value = await $fetch<Detail>(`/api/admin/questions/${id}`)
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
async function copy() {
  if (!selected.value || !testKey.value) return
  msg.value = null
  try {
    const r = await $fetch<{ questions: number }>(`/api/admin/questions/${selected.value}/copy`, { method: 'POST', body: { testKey: testKey.value } })
    msg.value = { tone: 'ok', text: `Pregunta agregada. La prueba ahora tiene ${r.questions} preguntas.` }
    await open(selected.value)
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
const plain = (md: string) => md.replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim()
const pctClass = (p: number | null) => (p === null ? '' : p < 40 ? 'warn' : p >= 75 ? 'ok' : '')
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Banco de preguntas</h1>
      <p class="adm-muted">Todas las preguntas de los cursos y pruebas en un solo lugar. Busca, mira qué tanto aciertan los estudiantes y reutiliza preguntas en diagnósticos y simulacros.</p>
    </div>

    <section class="adm-card adm-row" style="align-items: flex-end">
      <div class="adm-field" style="flex: 2; min-width: 200px"><label for="b-q">Buscar</label><input id="b-q" v-model="q" type="search" placeholder="Texto del enunciado o clave…"></div>
      <div class="adm-field"><label for="b-area">Área</label><select id="b-area" v-model="area"><option value="">Todas</option><option v-for="a in data?.areas" :key="a.code" :value="a.code">{{ a.name }}</option></select></div>
      <div class="adm-field"><label for="b-type">Tipo</label><select id="b-type" v-model="type"><option value="">Todos</option><option v-for="(l, k) in TYPES" :key="k" :value="k">{{ l }}</option></select></div>
      <div class="adm-field"><label for="b-dif">Dificultad</label><select id="b-dif" v-model="difficulty"><option value="">Todas</option><option v-for="d in 5" :key="d" :value="d">{{ d }}</option></select></div>
      <div class="adm-field"><label for="b-sort">Ordenar</label><select id="b-sort" v-model="sort"><option value="recent">Más recientes</option><option value="hardest">Más difíciles (menos aciertos)</option><option value="most_answered">Más respondidas</option></select></div>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <div class="bank" :class="selected && 'has-detail'">
      <section class="adm-card" :style="pending ? 'opacity:.6' : ''">
        <p class="adm-muted" style="margin-top: 0">{{ (data?.total ?? 0).toLocaleString('es-CO') }} pregunta(s)</p>
        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead><tr><th>Pregunta</th><th>Área</th><th>Tipo</th><th class="num">Dif.</th><th class="num">Usos</th><th class="num">Aciertos</th></tr></thead>
            <tbody>
              <tr v-for="i in data?.items" :key="i.id" class="bank-row" :class="selected === i.id && 'is-sel'" tabindex="0" @click="open(i.id)" @keydown.enter="open(i.id)">
                <td>{{ plain(i.stem).slice(0, 140) }}<span v-if="i.stem.length > 140">…</span><br><span class="adm-muted" style="font-size: 0.75rem">{{ i.key }}</span></td>
                <td>{{ i.area ?? '—' }}</td>
                <td>{{ TYPES[i.type] ?? i.type }}</td>
                <td class="num">{{ i.difficulty }}</td>
                <td class="num">{{ i.uses }}</td>
                <td class="num"><span v-if="i.correct_pct !== null" class="adm-badge" :class="pctClass(i.correct_pct)">{{ i.correct_pct }} %</span><span v-else class="adm-muted">—</span><br><span class="adm-muted" style="font-size: 0.75rem">{{ i.answered }} resp.</span></td>
              </tr>
              <tr v-if="!data?.items.length"><td colspan="6" class="adm-muted">No hay preguntas con estos filtros.</td></tr>
            </tbody>
          </table>
        </div>
        <div v-if="page > 1 || data?.hasMore" class="adm-row" style="margin-top: 12px">
          <button v-if="page > 1" type="button" class="adm-btn adm-btn-ghost" @click="page--">← Anteriores</button>
          <button v-if="data?.hasMore" type="button" class="adm-btn adm-btn-ghost" @click="page++">Siguientes →</button>
        </div>
      </section>

      <aside v-if="selected" class="adm-card adm-field bank-detail" style="gap: 12px" aria-label="Detalle de la pregunta">
        <div class="adm-row" style="justify-content: space-between">
          <h2 style="margin: 0">Pregunta</h2>
          <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" aria-label="Cerrar el detalle" @click="selected = null">✕</button>
        </div>
        <p v-if="!detail && !msg" class="adm-muted">Cargando…</p>
        <template v-if="detail?.data && detail.html">
          <p class="adm-muted" style="margin: 0">{{ TYPES[detail.data.type] }} · dificultad {{ detail.data.difficulty }} · {{ detail.data.competency ?? 'sin competencia' }}</p>
          <!-- El Markdown se convierte en el servidor con HTML desactivado (sin riesgo de código incrustado). -->
          <div class="bank-md" v-html="detail.html.stem" />
          <ul v-if="detail.data.options" class="bank-opts">
            <li v-for="o in detail.data.options" :key="o.key" :class="o.correct && 'ok'">{{ o.correct ? '✔' : '○' }} {{ plain(o.label) }}</li>
          </ul>
          <p v-else-if="detail.data.type === 'true_false'"><strong>Respuesta:</strong> {{ detail.data.answer ? 'Verdadero' : 'Falso' }}</p>
          <ul v-else-if="detail.data.pairs" class="bank-opts"><li v-for="(p, i) in detail.data.pairs" :key="i">{{ plain(p.left) }} → {{ p.right }}</li></ul>
          <ol v-else-if="detail.data.items" class="bank-opts"><li v-for="(it, i) in detail.data.items" :key="i">{{ plain(it.label) }}</li></ol>
          <p v-else-if="detail.data.type === 'numeric'"><strong>Respuesta:</strong> {{ detail.data.value }} {{ detail.data.unit ?? '' }} <span class="adm-muted">(± {{ detail.data.tolerance }})</span></p>
          <p v-else-if="detail.data.accepted"><strong>Respuestas aceptadas:</strong> {{ detail.data.accepted.join(' · ') }}</p>
          <details><summary>Explicación</summary><div class="bank-md" v-html="detail.html.explanation" /></details>

          <p style="margin: 0">
            <strong>Estadísticas:</strong>
            <template v-if="detail.stats.answered">{{ detail.stats.answered }} respuestas · {{ Math.round((detail.stats.correct / detail.stats.answered) * 100) }} % de acierto</template>
            <span v-else class="adm-muted">aún nadie la ha respondido.</span>
          </p>
          <div>
            <strong>Se usa en:</strong>
            <ul style="margin: 4px 0 0; padding-left: 18px">
              <li v-for="(u, i) in detail.usage" :key="i">
                {{ USES[u.type] ?? u.type }}: {{ u.course ? `${u.course} — ` : '' }}{{ u.title }}
                <NuxtLink v-if="u.course_slug" :to="`/admin/contenido/cursos/${u.course_slug}`">editar</NuxtLink>
                <NuxtLink v-else-if="u.test_key" :to="`/admin/contenido/pruebas/${u.test_key}`">editar</NuxtLink>
              </li>
              <li v-if="!detail.usage.length" class="adm-muted">Ninguna prueba</li>
            </ul>
          </div>

          <div class="adm-field" style="gap: 6px; border-top: 1px solid #e5e7eb; padding-top: 12px">
            <label for="b-test"><strong>Reutilizar en un diagnóstico o simulacro</strong></label>
            <div class="adm-row">
              <select id="b-test" v-model="testKey" style="flex: 1"><option value="" disabled>Elige la prueba</option><option v-for="t in data?.tests" :key="t.key" :value="t.key">{{ t.type === 'mock_exam' ? 'Simulacro' : 'Diagnóstico' }}: {{ t.title }}</option></select>
              <button type="button" class="adm-btn adm-btn-sm" :disabled="!testKey" @click="copy">Agregar</button>
            </div>
          </div>
        </template>
        <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.bank {
  display: grid;
  gap: 16px;
  align-items: start;
}
.bank.has-detail {
  grid-template-columns: minmax(0, 1fr) 380px;
}
@media (max-width: 1100px) {
  .bank.has-detail {
    grid-template-columns: 1fr;
  }
}
.bank-row {
  cursor: pointer;
}
.bank-row:hover,
.bank-row.is-sel {
  background: #eef2ff;
}
.bank-detail {
  position: sticky;
  top: 12px;
  max-height: calc(100vh - 24px);
  overflow: auto;
}
.bank-md :deep(p) {
  margin: 0 0 8px;
}
.bank-md :deep(table) {
  border-collapse: collapse;
}
.bank-md :deep(td),
.bank-md :deep(th) {
  border: 1px solid #e5e7eb;
  padding: 2px 6px;
}
.bank-opts {
  margin: 0;
  padding-left: 4px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bank-opts li.ok {
  color: #15803d;
  font-weight: 600;
}
</style>
