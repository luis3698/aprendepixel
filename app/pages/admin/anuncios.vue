<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Anuncios en el sitio: avisos que aparecen arriba de cada página para todos, un rol o un colegio, entre dos fechas. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Anuncios · Administración', robots: 'noindex' })

type Item = { id: string; title: string; body: string; link: string | null; image: string | null; tone: 'info' | 'success' | 'warning'; audience: string; school_id: number | null; school_name: string | null; starts_at: string; ends_at: string | null; active: boolean }
const { data, refresh } = await useFetch<{ items: Item[] }>('/api/admin/announcements')

const AUDIENCES = { all: 'Todas las personas', student: 'Estudiantes', teacher: 'Docentes', guardian: 'Acudientes', school: 'Un colegio' } as const
const TONES = { info: 'Información (azul)', success: 'Buena noticia (verde)', warning: 'Importante (amarillo)' } as const

/** Fecha UTC → «AAAA-MM-DDTHH:MM» en hora de Colombia (para los campos de fecha y hora). */
const toLocal = (d: Date | string) => new Date(new Date(d).getTime() - 5 * 3600_000).toISOString().slice(0, 16)
const blank = () => ({ title: '', body: '', link: '', imageId: '', tone: 'info' as Item['tone'], audience: 'all' as keyof typeof AUDIENCES, startsAt: toLocal(new Date()), endsAt: '', active: true })
const form = reactive(blank())
const geo = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const editing = ref<string | null>(null)
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
const busy = ref(false)

function edit(i: Item) {
  editing.value = i.id
  Object.assign(form, { title: i.title, body: i.body, link: i.link ?? '', imageId: i.image ?? '', tone: i.tone, audience: i.audience, startsAt: toLocal(i.starts_at), endsAt: i.ends_at ? toLocal(i.ends_at) : '', active: i.active })
  geo.value = { department: '', municipality: '', school: i.school_id ? String(i.school_id) : '', grade: '' }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function reset() {
  editing.value = null
  Object.assign(form, blank())
  geo.value = { department: '', municipality: '', school: '', grade: '' }
}
const payload = () => ({
  ...form,
  link: form.link.trim() || null,
  imageId: form.imageId || null,
  endsAt: form.endsAt || null,
  schoolId: form.audience === 'school' && geo.value.school ? Number(geo.value.school) : null,
})
const uploading = ref(false)
/** Sube la portada elegida y la deja lista en el formulario (se enlaza al guardar el anuncio). */
async function pickImage(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  msg.value = null
  uploading.value = true
  try {
    const fd = new FormData()
    fd.append('file', file)
    const r = await $fetch<{ id: string }>('/api/admin/announcements/image', { method: 'POST', body: fd })
    form.imageId = r.id
  } catch (err) {
    msg.value = { tone: 'error', text: apiError(err).message }
  } finally {
    uploading.value = false
  }
}
async function save() {
  msg.value = null
  busy.value = true
  try {
    if (editing.value) await $fetch(`/api/admin/announcements/${editing.value}`, { method: 'PUT', body: payload() })
    else await $fetch('/api/admin/announcements', { method: 'POST', body: payload() })
    msg.value = { tone: 'ok', text: editing.value ? 'Anuncio guardado.' : 'Anuncio publicado.' }
    reset()
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
async function toggle(i: Item) {
  edit(i)
  form.active = !i.active
  await save()
}
async function remove(i: Item) {
  if (!confirm(`¿Borrar el anuncio «${i.title}»?`)) return
  await $fetch(`/api/admin/announcements/${i.id}`, { method: 'DELETE' }).catch((e) => (msg.value = { tone: 'error', text: apiError(e).message }))
  await refresh()
}
const now = Date.now()
const state = (i: Item) => (!i.active ? 'Desactivado' : new Date(i.starts_at).getTime() > now ? 'Programado' : i.ends_at && new Date(i.ends_at).getTime() < now ? 'Vencido' : 'Visible')
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' })
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Anuncios en el sitio</h1>
      <p class="adm-muted">Muestra un aviso arriba de todas las páginas del sitio (por ejemplo, un cambio de horario, un nuevo curso o una jornada especial). Cada persona puede cerrarlo.</p>
    </div>

    <form class="adm-card adm-field" style="gap: 12px" @submit.prevent="save">
      <h2>{{ editing ? 'Editar anuncio' : 'Nuevo anuncio' }}</h2>
      <div class="adm-field"><label for="an-title">Título</label><input id="an-title" v-model="form.title" maxlength="100" required></div>
      <div class="adm-field"><label for="an-body">Mensaje ({{ form.body.length }}/400)</label><textarea id="an-body" v-model="form.body" rows="3" maxlength="400" required /></div>
      <div class="adm-row">
        <div class="adm-field" style="flex: 1; min-width: 200px"><label for="an-link">Enlace «Ver más» (opcional)</label><input id="an-link" v-model="form.link" placeholder="/cursos" pattern="/.*"></div>
        <div class="adm-field"><label for="an-tone">Estilo</label><select id="an-tone" v-model="form.tone"><option v-for="(l, k) in TONES" :key="k" :value="k">{{ l }}</option></select></div>
        <div class="adm-field"><label for="an-aud">¿Para quién?</label><select id="an-aud" v-model="form.audience"><option v-for="(l, k) in AUDIENCES" :key="k" :value="k">{{ l }}</option></select></div>
      </div>
      <div class="adm-field">
        <label for="an-img">Portada (opcional)</label>
        <input id="an-img" type="file" accept="image/png,image/jpeg" :disabled="uploading" @change="pickImage">
        <span class="adm-muted">PNG o JPG de hasta 2 MB. Se ve mejor en formato panorámico, por ejemplo 1200 × 400 px.</span>
        <div v-if="form.imageId" class="adm-row" style="align-items: flex-start">
          <img :src="`/api/announcements/image/${form.imageId}`" alt="Vista previa de la portada" style="max-width: 360px; width: 100%; max-height: 160px; object-fit: cover; border: 2px solid currentColor">
          <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="form.imageId = ''">Quitar portada</button>
        </div>
      </div>
      <AdminFilters v-if="form.audience === 'school'" v-model="geo" />
      <div class="adm-row">
        <div class="adm-field"><label for="an-start">Desde (hora de Colombia)</label><input id="an-start" v-model="form.startsAt" type="datetime-local" required></div>
        <div class="adm-field"><label for="an-end">Hasta (opcional)</label><input id="an-end" v-model="form.endsAt" type="datetime-local"></div>
        <label class="adm-row" style="align-self: flex-end"><input v-model="form.active" type="checkbox"> Activo</label>
      </div>
      <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>
      <div class="adm-row">
        <button class="adm-btn" :disabled="busy">{{ editing ? 'Guardar cambios' : 'Publicar anuncio' }}</button>
        <button v-if="editing" type="button" class="adm-btn adm-btn-ghost" @click="reset">Cancelar</button>
      </div>
    </form>

    <section class="adm-card">
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Anuncio</th><th>Para</th><th>Fechas</th><th>Estado</th><th /></tr></thead>
          <tbody>
            <tr v-for="i in data?.items" :key="i.id">
              <td>
                <img v-if="i.image" :src="`/api/announcements/image/${i.image}`" alt="" style="width: 120px; height: 40px; object-fit: cover; border: 1px solid currentColor; margin-bottom: 4px">
                <strong>{{ i.title }}</strong><br><span class="adm-muted">{{ i.body }}</span>
              </td>
              <td>{{ i.audience === 'school' ? (i.school_name ?? 'Colegio') : AUDIENCES[i.audience as keyof typeof AUDIENCES] }}</td>
              <td style="white-space: nowrap">{{ fmt(i.starts_at) }}<br><span class="adm-muted">{{ i.ends_at ? `hasta ${fmt(i.ends_at)}` : 'sin fecha de fin' }}</span></td>
              <td><span class="adm-badge" :class="state(i) === 'Visible' ? 'ok' : 'warn'">{{ state(i) }}</span></td>
              <td>
                <div class="adm-row">
                  <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="edit(i)">Editar</button>
                  <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" @click="toggle(i)">{{ i.active ? 'Desactivar' : 'Activar' }}</button>
                  <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" @click="remove(i)">Borrar</button>
                </div>
              </td>
            </tr>
            <tr v-if="!data?.items.length"><td colspan="5" class="adm-muted">Aún no hay anuncios.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
