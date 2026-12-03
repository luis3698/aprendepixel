<script setup lang="ts">
import { AUDIENCIAS_ENCUESTA, PLANTILLA_ENCUESTA, type AudienciaEncuesta, type PreguntaEncuesta, type ResumenPregunta, type TipoPregunta } from '#shared/utils/surveys'

/** Encuestas de satisfacción: crear, abrir o cerrar, y ver resultados (anónimos) con NPS. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Encuestas · Administración', robots: 'noindex' })

type Item = { id: string; title: string; audience: AudienciaEncuesta; is_active: boolean; ends_at: string | null; created_at: string; answered: number; skipped: number }
type Detalle = { id: string; title: string; respondidas: number; omitidas: number; resumen: ResumenPregunta[] }
const { data, refresh } = await useFetch<{ items: Item[] }>('/api/admin/surveys')
const TIPOS: Record<TipoPregunta, string> = { nps: 'Recomendación (0 a 10)', escala: 'Escala (1 a 5)', texto: 'Texto libre' }

const blank = () => ({ title: 'Cuéntanos cómo te va con AprendePixel', intro: '', audience: 'all' as AudienciaEncuesta, endsAt: '', questions: PLANTILLA_ENCUESTA.map((q) => ({ ...q })) as PreguntaEncuesta[] })
const form = reactive(blank())
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
const busy = ref(false)
const creando = ref(false)

function agregar() {
  const n = Math.max(0, ...form.questions.map((q) => Number(q.id.slice(1)))) + 1
  form.questions.push({ id: `p${n}`, tipo: 'escala', texto: '' })
}
async function crear() {
  busy.value = true
  msg.value = null
  try {
    await $fetch('/api/admin/surveys', { method: 'POST', body: { ...form, intro: form.intro || null, endsAt: form.endsAt ? new Date(`${form.endsAt}T23:59:00-05:00`) : null } })
    Object.assign(form, blank())
    creando.value = false
    msg.value = { tone: 'ok', text: 'Encuesta creada y activa. Aparecerá a las personas de la audiencia al entrar al sitio.' }
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
async function alternar(i: Item) {
  await $fetch(`/api/admin/surveys/${i.id}`, { method: 'PATCH', body: { isActive: !i.is_active } })
  await refresh()
}
const detalle = ref<Detalle | null>(null)
async function ver(i: Item) {
  detalle.value = await $fetch<Detalle>(`/api/admin/surveys/${i.id}`)
}
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
const pct = (n: number, t: number) => (t ? Math.round((n / t) * 100) : 0)
const colorNps = (n: number | null) => (n === null ? '#6b7280' : n >= 50 ? '#15803d' : n >= 0 ? '#b45309' : '#b91c1c')
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>Encuestas de satisfacción</h1>
        <p class="adm-muted">Pregunta a estudiantes, docentes o acudientes qué tal les va. Cada persona ve la encuesta una sola vez y puede omitirla. Los resultados son anónimos.</p>
      </div>
      <button v-if="!creando" type="button" class="adm-btn" @click="creando = true">Nueva encuesta</button>
    </div>
    <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>

    <form v-if="creando" class="adm-card adm-field" style="gap: 14px" @submit.prevent="crear">
      <h2 style="margin: 0">Nueva encuesta</h2>
      <div class="adm-row">
        <div class="adm-field" style="flex: 2; min-width: 240px"><label for="s-title">Título</label><input id="s-title" v-model="form.title" maxlength="120" required></div>
        <div class="adm-field"><label for="s-aud">¿Para quién?</label><select id="s-aud" v-model="form.audience"><option v-for="(l, k) in AUDIENCIAS_ENCUESTA" :key="k" :value="k">{{ l }}</option></select></div>
        <div class="adm-field"><label for="s-end">Cierra (opcional)</label><input id="s-end" v-model="form.endsAt" type="date"></div>
      </div>
      <div class="adm-field"><label for="s-intro">Texto de invitación (opcional)</label><input id="s-intro" v-model="form.intro" maxlength="255" placeholder="Ayúdanos a mejorar AprendePixel. Toma menos de un minuto."></div>
      <fieldset class="adm-field" style="gap: 8px; border: 0; padding: 0">
        <legend style="font-weight: 600; margin-bottom: 6px">Preguntas</legend>
        <div v-for="(q, i) in form.questions" :key="q.id" class="adm-row" style="align-items: flex-end">
          <div class="adm-field" style="flex: 3; min-width: 240px"><label :for="`q-${q.id}`">Pregunta {{ i + 1 }}</label><input :id="`q-${q.id}`" v-model="q.texto" maxlength="200" required></div>
          <div class="adm-field"><label :for="`t-${q.id}`">Tipo</label><select :id="`t-${q.id}`" v-model="q.tipo"><option v-for="(l, k) in TIPOS" :key="k" :value="k">{{ l }}</option></select></div>
          <label class="adm-row" style="gap: 4px; align-items: center"><input v-model="q.opcional" type="checkbox"> Opcional</label>
          <button type="button" class="adm-btn adm-btn-ghost" :disabled="form.questions.length === 1" @click="form.questions.splice(i, 1)">Quitar</button>
        </div>
        <button v-if="form.questions.length < 10" type="button" class="adm-btn adm-btn-ghost" style="align-self: flex-start" @click="agregar">+ Agregar pregunta</button>
      </fieldset>
      <div class="adm-row">
        <button class="adm-btn" :disabled="busy">{{ busy ? 'Creando…' : 'Crear y activar' }}</button>
        <button type="button" class="adm-btn adm-btn-ghost" @click="creando = false">Cancelar</button>
      </div>
    </form>

    <section class="adm-card">
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Encuesta</th><th>Audiencia</th><th>Respuestas</th><th>Estado</th><th /></tr></thead>
          <tbody>
            <tr v-for="i in data?.items" :key="i.id">
              <td>{{ i.title }}<br><span class="adm-muted" style="font-size: 0.8rem">Creada el {{ fmt(i.created_at) }}{{ i.ends_at ? ` · cierra el ${fmt(i.ends_at)}` : '' }}</span></td>
              <td>{{ AUDIENCIAS_ENCUESTA[i.audience] }}</td>
              <td>{{ i.answered }} <span class="adm-muted">({{ i.skipped }} omitida{{ i.skipped === 1 ? '' : 's' }})</span></td>
              <td><span class="adm-badge">{{ i.is_active ? 'Activa' : 'Cerrada' }}</span></td>
              <td style="white-space: nowrap">
                <button type="button" class="adm-btn adm-btn-ghost" @click="ver(i)">Resultados</button>
                <button type="button" class="adm-btn adm-btn-ghost" @click="alternar(i)">{{ i.is_active ? 'Cerrar' : 'Reabrir' }}</button>
              </td>
            </tr>
            <tr v-if="!data?.items.length"><td colspan="5" class="adm-muted">Aún no hay encuestas. Crea la primera con «Nueva encuesta».</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-if="detalle" class="adm-card adm-field" style="gap: 16px" aria-live="polite">
      <div class="adm-row" style="justify-content: space-between">
        <h2 style="margin: 0">Resultados: {{ detalle.title }}</h2>
        <button type="button" class="adm-btn adm-btn-ghost" @click="detalle = null">Cerrar</button>
      </div>
      <p class="adm-muted" style="margin: 0">{{ detalle.respondidas }} respuesta(s) · {{ detalle.omitidas }} persona(s) la omitieron.</p>
      <div v-for="r in detalle.resumen" :key="r.id" class="adm-field" style="gap: 8px; border-top: 1px solid #e5e7eb; padding-top: 12px">
        <p style="margin: 0; font-weight: 600">{{ r.texto }}</p>
        <template v-if="r.tipo === 'nps'">
          <p style="margin: 0">
            NPS: <strong :style="{ color: colorNps(r.nps), fontSize: '1.4rem' }">{{ r.nps ?? '—' }}</strong>
            <span class="adm-muted"> · Promotores {{ pct(r.promotores, r.n) }}% · Pasivos {{ pct(r.pasivos, r.n) }}% · Detractores {{ pct(r.detractores, r.n) }}%</span>
          </p>
          <div class="barras" aria-hidden="true">
            <div v-for="(c, v) in r.distribucion" :key="v" class="barra-col">
              <div class="barra" :style="{ height: `${pct(c, Math.max(...r.distribucion))}%`, background: v >= 9 ? '#15803d' : v >= 7 ? '#9ca3af' : '#dc2626' }" />
              <span>{{ v }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="r.tipo === 'escala'">
          <p style="margin: 0">Promedio: <strong style="font-size: 1.2rem">{{ r.promedio ?? '—' }}</strong> <span class="adm-muted">de 5 · {{ r.n }} respuesta(s)</span></p>
          <div class="adm-row" style="gap: 6px; font-size: 0.85rem">
            <span v-for="(c, v) in r.distribucion" :key="v" class="adm-badge">{{ v + 1 }}: {{ c }}</span>
          </div>
        </template>
        <template v-else>
          <p class="adm-muted" style="margin: 0">{{ r.n }} comentario(s)</p>
          <ul style="margin: 0; padding-left: 18px; max-height: 260px; overflow: auto">
            <li v-for="(c, k) in r.comentarios" :key="k" style="margin-bottom: 4px">{{ c }}</li>
          </ul>
        </template>
      </div>
    </section>
  </div>
</template>

<style scoped>
.barras {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 4px;
  height: 120px;
}
.barra-col {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 2px;
  font-size: 0.75rem;
}
.barra {
  width: 100%;
  min-height: 2px;
  border-radius: 2px 2px 0 0;
}
</style>
