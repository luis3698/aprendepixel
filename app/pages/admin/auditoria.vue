<script setup lang="ts">
/** Registro de auditoría: quién hizo qué en la administración, con filtros y descarga en CSV. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Auditoría · Administración', robots: 'noindex' })

type Item = { id: number; created_at: string; actor_email: string | null; action: string; entity_type: string; entity_id: string | null; summary: string }
const AREAS = {
  '': 'Todas las acciones',
  user: 'Cuentas (una por una)',
  users: 'Cuentas en bloque',
  package: 'Paquetes de cuentas',
  content: 'Contenido',
  course: 'Revisión de cursos',
  certificate: 'Certificados',
  push: 'Notificaciones',
  forum: 'Moderación del foro',
  request: 'Solicitudes de colegios',
  announcement: 'Anuncios',
  settings: 'Ajustes del sitio (mantenimiento y chat)',
  report: 'Reportes descargados',
  question: 'Banco de preguntas',
} as const

const q = ref('')
const area = ref<keyof typeof AREAS>('')
const from = ref('')
const to = ref('')
const page = ref(1)
const debouncedQ = refDebounced(q, 350)
const query = computed(() => ({ q: debouncedQ.value || undefined, area: area.value || undefined, from: from.value || undefined, to: to.value || undefined, page: page.value }))
watch([debouncedQ, area, from, to], () => (page.value = 1))
const { data, pending, error } = await useFetch<{ items: Item[]; hasMore: boolean; page: number }>('/api/admin/audit', { query })

const csvUrl = computed(() => {
  const p = new URLSearchParams(Object.entries({ ...query.value, page: undefined, format: 'csv' }).filter(([, v]) => v !== undefined) as [string, string][])
  return `/api/admin/audit?${p}`
})
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' })
const areaOf = (action: string) => AREAS[action.split('.')[0] as keyof typeof AREAS] ?? action
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Auditoría</h1>
      <p class="adm-muted">Historial de las acciones hechas en la administración: cambios de roles, bloqueos, borrados, publicaciones, avisos y más. No se puede editar ni borrar.</p>
    </div>

    <section class="adm-card adm-row" style="align-items: flex-end">
      <div class="adm-field" style="flex: 2; min-width: 200px">
        <label for="a-q">Buscar</label>
        <input id="a-q" v-model="q" type="search" placeholder="Correo, descripción o identificador…">
      </div>
      <div class="adm-field" style="flex: 1; min-width: 180px">
        <label for="a-area">Tipo de acción</label>
        <select id="a-area" v-model="area"><option v-for="(l, k) in AREAS" :key="k" :value="k">{{ l }}</option></select>
      </div>
      <div class="adm-field"><label for="a-from">Desde</label><input id="a-from" v-model="from" type="date"></div>
      <div class="adm-field"><label for="a-to">Hasta</label><input id="a-to" v-model="to" type="date"></div>
      <a :href="csvUrl" class="adm-btn adm-btn-ghost" download>Descargar CSV</a>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else class="adm-card">
      <div class="adm-table-wrap" :style="pending ? 'opacity:.6' : ''">
        <table class="adm-table">
          <thead><tr><th>Fecha</th><th>Persona</th><th>Tipo</th><th>Descripción</th></tr></thead>
          <tbody>
            <tr v-for="i in data?.items" :key="i.id">
              <td style="white-space: nowrap">{{ fmt(i.created_at) }}</td>
              <td>{{ i.actor_email ?? '—' }}</td>
              <td><span class="adm-badge">{{ areaOf(i.action) }}</span></td>
              <td>{{ i.summary }}<br><span class="adm-muted" style="font-size: 0.8rem">{{ i.action }}{{ i.entity_id ? ` · ${i.entity_id}` : '' }}</span></td>
            </tr>
            <tr v-if="!data?.items.length"><td colspan="4" class="adm-muted">No hay acciones registradas con estos filtros.</td></tr>
          </tbody>
        </table>
      </div>
      <div v-if="page > 1 || data?.hasMore" class="adm-row" style="margin-top: 12px">
        <button v-if="page > 1" type="button" class="adm-btn adm-btn-ghost" @click="page--">← Más recientes</button>
        <button v-if="data?.hasMore" type="button" class="adm-btn adm-btn-ghost" @click="page++">Más antiguas →</button>
      </div>
    </section>
  </div>
</template>
