<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Avisos push: enviar una notificación a todos, a un rol, a un colegio o a un paquete de cuentas. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Notificaciones · Administración', robots: 'noindex' })

type History = { title: string; body: string; link: string | null; audience: string; audience_value: string | null; recipients: number; delivered: number; failed: number; created_at: string; author: string | null }
const { data, refresh } = await useFetch<{ available: boolean; devices: number; users: number; history: History[] }>('/api/admin/push')
const { data: packages } = await useFetch<{ packages: { id: string; name: string; code: string }[] }>('/api/admin/packages')

const ROLES = { student: 'Estudiantes', teacher: 'Docentes', guardian: 'Acudientes', editor: 'Editores', admin: 'Administradores' } as const
const AUDIENCES = { all: 'Todas las cuentas', role: 'Un rol', school: 'Un colegio', package: 'Un paquete de cuentas' } as const

/** Portadas pixel art disponibles (public/notificaciones/<nombre>-banner.png). */
const IMAGES = { '': 'Sin portada', trophy: 'Trofeo', flame: 'Llama de racha', star: 'Estrella', book: 'Libro', home: 'Casa', reto: 'Reto' } as const

const form = reactive({ audience: 'all' as keyof typeof AUDIENCES, role: 'student' as keyof typeof ROLES, pkg: '', title: '', body: '', link: '', image: '' as keyof typeof IMAGES })
const geo = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const preview = ref<{ users: number; devices: number } | null>(null)
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
const busy = ref(false)

const payload = (dryRun: boolean) => ({
  audience: form.audience,
  role: form.audience === 'role' ? form.role : undefined,
  school: form.audience === 'school' && geo.value.school ? Number(geo.value.school) : undefined,
  package: form.audience === 'package' && form.pkg ? form.pkg : undefined,
  title: form.title.trim() || 'Vista previa',
  body: form.body.trim() || 'Vista previa',
  link: form.link.trim() || null,
  image: form.image || null,
  dryRun,
})
watch([() => form.audience, () => form.role, () => form.pkg, () => geo.value.school], () => (preview.value = null))

async function count() {
  msg.value = null
  try {
    preview.value = await $fetch('/api/admin/push', { method: 'POST', body: payload(true) })
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}

async function send() {
  msg.value = null
  if (!preview.value) await count()
  if (!preview.value) return
  if (!confirm(`¿Enviar «${form.title}» a ${preview.value.users} cuenta(s) (${preview.value.devices} dispositivo(s))?`)) return
  busy.value = true
  try {
    const r = await $fetch<{ delivered: number; failed: number }>('/api/admin/push', { method: 'POST', body: payload(false) })
    msg.value = { tone: 'ok', text: `Aviso enviado: ${r.delivered} entregado(s) a Firebase, ${r.failed} con error.` }
    form.title = ''
    form.body = ''
    form.link = ''
    form.image = ''
    preview.value = null
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}

const audienceLabel = (h: History) => {
  if (h.audience === 'role') return `Rol: ${ROLES[h.audience_value as keyof typeof ROLES] ?? h.audience_value}`
  if (h.audience === 'package') return `Paquete: ${packages.value?.packages.find((p) => p.id === h.audience_value)?.name ?? h.audience_value}`
  if (h.audience === 'school') return `Colegio n.º ${h.audience_value}`
  return 'Todas las cuentas'
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Notificaciones push</h1>
      <p class="adm-muted">Envía avisos al celular o computador de los usuarios que activaron las notificaciones en su perfil.</p>
    </div>

    <p v-if="data && !data.available" class="adm-alert error">
      Las notificaciones push necesitan el proyecto real de Firebase (clave VAPID y cuenta de servicio en el archivo .env). Con el emulador solo puedes contar destinatarios.
    </p>

    <section class="adm-kpis">
      <div class="adm-card adm-kpi"><span class="adm-muted">Dispositivos registrados</span><strong>{{ data?.devices ?? 0 }}</strong></div>
      <div class="adm-card adm-kpi"><span class="adm-muted">Usuarios con avisos activos</span><strong>{{ data?.users ?? 0 }}</strong></div>
    </section>

    <form class="adm-card adm-field" style="gap: 14px" @submit.prevent="send">
      <h2>Nuevo aviso</h2>
      <div class="adm-field">
        <label for="n-aud">¿A quién?</label>
        <select id="n-aud" v-model="form.audience">
          <option v-for="(label, key) in AUDIENCES" :key="key" :value="key">{{ label }}</option>
        </select>
      </div>
      <div v-if="form.audience === 'role'" class="adm-field">
        <label for="n-role">Rol</label>
        <select id="n-role" v-model="form.role"><option v-for="(label, key) in ROLES" :key="key" :value="key">{{ label }}</option></select>
      </div>
      <AdminFilters v-if="form.audience === 'school'" v-model="geo" />
      <div v-if="form.audience === 'package'" class="adm-field">
        <label for="n-pkg">Paquete</label>
        <select id="n-pkg" v-model="form.pkg" required>
          <option value="" disabled>Elige un paquete</option>
          <option v-for="p in packages?.packages" :key="p.id" :value="p.id">{{ p.name }} ({{ p.code }})</option>
        </select>
      </div>
      <div class="adm-field">
        <label for="n-title">Título <span class="adm-muted">({{ form.title.length }}/80)</span></label>
        <input id="n-title" v-model="form.title" maxlength="80" required placeholder="¡Nuevos cursos disponibles!">
      </div>
      <div class="adm-field">
        <label for="n-body">Mensaje <span class="adm-muted">({{ form.body.length }}/240)</span></label>
        <textarea id="n-body" v-model="form.body" maxlength="240" rows="3" required placeholder="Ya puedes estudiar los cursos de inglés para 6.º a 8.º." />
      </div>
      <div class="adm-field">
        <label for="n-link">Abrir al tocar (opcional)</label>
        <input id="n-link" v-model="form.link" maxlength="200" placeholder="/cursos" pattern="/.*">
        <span class="adm-muted">Una ruta del sitio que empiece por «/». Si lo dejas vacío, abre el perfil.</span>
      </div>
      <div class="adm-field">
        <label for="n-img">Portada (opcional)</label>
        <select id="n-img" v-model="form.image"><option v-for="(label, key) in IMAGES" :key="key" :value="key">{{ label }}</option></select>
        <img v-if="form.image" :src="`/notificaciones/${form.image}-banner.png`" :alt="`Vista previa de la portada: ${IMAGES[form.image]}`" style="max-width: 360px; width: 100%; image-rendering: pixelated; border: 2px solid currentColor">
        <span class="adm-muted">Imagen grande que aparece dentro de la notificación (Chrome y Edge en computador y Android; algunos sistemas solo muestran el ícono).</span>
      </div>
      <p v-if="preview" class="adm-muted">Llegará a <strong>{{ preview.users }}</strong> cuenta(s) activa(s) con <strong>{{ preview.devices }}</strong> dispositivo(s) registrados.</p>
      <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>
      <div class="adm-row">
        <button type="button" class="adm-btn adm-btn-ghost" @click="count">Contar destinatarios</button>
        <button class="adm-btn" :disabled="busy || !data?.available">{{ busy ? 'Enviando…' : 'Enviar aviso' }}</button>
      </div>
    </form>

    <section class="adm-card adm-field" style="gap: 12px">
      <h2>Historial</h2>
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th>Fecha</th><th>Aviso</th><th>Para</th><th class="num">Cuentas</th><th class="num">Entregados</th><th class="num">Con error</th></tr></thead>
          <tbody>
            <tr v-for="(h, i) in data?.history" :key="i">
              <td>{{ fmt(h.created_at) }}</td>
              <td><strong>{{ h.title }}</strong><br><span class="adm-muted">{{ h.body }}</span></td>
              <td>{{ audienceLabel(h) }}</td>
              <td class="num">{{ h.recipients }}</td>
              <td class="num">{{ h.delivered }}</td>
              <td class="num">{{ h.failed }}</td>
            </tr>
            <tr v-if="!data?.history.length"><td colspan="6" class="adm-muted">Aún no se han enviado avisos.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
