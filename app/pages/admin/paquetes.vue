<script setup lang="ts">
/**
 * Paquetes de cuentas: lotes para un colegio. Las cuentas se vinculan registrándose con el código o
 * creándose en bloque aquí (Firebase envía a cada correo el enlace para crear su contraseña).
 */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Paquetes · Administración', robots: 'noindex' })

type Pkg = { id: string; name: string; code: string; max_accounts: number | null; expires_at: string | null; status: 'active' | 'blocked'; school_name: string | null; municipality: string | null; accounts: number; suspended: number; created_at: string }
const { data, refresh, error } = await useFetch<{ packages: Pkg[] }>('/api/admin/packages')
const message = ref<{ ok: boolean; text: string } | null>(null)

// ── Crear ──
const form = reactive({ name: '', department: '', municipality: '', schoolId: '', maxAccounts: '', expiresAt: '' })
const { data: departments } = await useFetch<{ code: string; name: string }[]>('/api/geo/departments')
const municipalities = ref<{ code: string; name: string }[]>([])
const schools = ref<{ id: number; name: string }[]>([])
watch(() => form.department, async (d) => {
  form.municipality = ''
  municipalities.value = d ? await $fetch('/api/geo/municipalities', { query: { department: d } }) : []
})
watch(() => form.municipality, async (m) => {
  form.schoolId = ''
  schools.value = m ? await $fetch('/api/geo/schools', { query: { municipality: m } }) : []
})
async function create() {
  message.value = null
  try {
    const r = await $fetch<{ code: string }>('/api/admin/packages', {
      method: 'POST',
      body: { name: form.name, schoolId: form.schoolId ? Number(form.schoolId) : null, maxAccounts: form.maxAccounts ? Number(form.maxAccounts) : null, expiresAt: form.expiresAt || null },
    })
    message.value = { ok: true, text: `Paquete creado con el código ${r.code}. Compártelo con el colegio.` }
    Object.assign(form, { name: '', maxAccounts: '', expiresAt: '' })
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}
async function toggle(p: Pkg) {
  try {
    await $fetch(`/api/admin/packages/${p.id}`, { method: 'PATCH', body: { status: p.status === 'active' ? 'blocked' : 'active' } })
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}

// ── Cuentas en bloque ──
const bulkFor = ref<Pkg | null>(null)
const bulk = reactive({ role: 'student' as 'student' | 'teacher', text: '', busy: false, results: [] as { email: string; ok: boolean; message: string }[] })
const parsed = computed(() =>
  bulk.text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [email = '', alias = ''] = l.split(/[;,\t]/).map((x) => x.trim())
      return { email, alias }
    }),
)
async function createAccounts() {
  if (!bulkFor.value) return
  bulk.busy = true
  bulk.results = []
  message.value = null
  try {
    const r = await $fetch<{ created: number; results: typeof bulk.results }>(`/api/admin/packages/${bulkFor.value.id}/accounts`, { method: 'POST', body: { role: bulk.role, rows: parsed.value } })
    bulk.results = r.results
    message.value = { ok: true, text: `${r.created} de ${parsed.value.length} cuentas creadas.` }
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  } finally {
    bulk.busy = false
  }
}
const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' }) : '—')
</script>

<template>
  <div class="adm-field" style="gap: 18px">
    <div>
      <h1>Paquetes de cuentas</h1>
      <p class="adm-muted">
        Un paquete agrupa las cuentas de un colegio. Los estudiantes escriben el código al registrarse, o creas las cuentas en bloque.
        Para bloquear o eliminar todas las cuentas de un paquete, usa «Ver cuentas» y la acción en bloque.
      </p>
    </div>
    <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'" role="status">{{ message.text }}</p>

    <section class="adm-card adm-field" style="gap: 12px">
      <h2>Nuevo paquete</h2>
      <div class="adm-row">
        <div class="adm-field" style="flex: 1; min-width: 220px"><label for="p-name">Nombre</label><input id="p-name" v-model="form.name" class="adm-input" placeholder="Ej.: I. E. San José — 2026"></div>
        <div class="adm-field"><label for="p-max">Máximo de cuentas</label><input id="p-max" v-model="form.maxAccounts" class="adm-input" type="number" min="1" placeholder="Sin límite" style="width: 130px"></div>
        <div class="adm-field"><label for="p-exp">Vence</label><input id="p-exp" v-model="form.expiresAt" class="adm-input" type="date"></div>
      </div>
      <div class="adm-row">
        <div class="adm-field"><label for="p-dep">Departamento</label><select id="p-dep" v-model="form.department"><option value="">Sin colegio</option><option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option></select></div>
        <div class="adm-field"><label for="p-mun">Municipio</label><select id="p-mun" v-model="form.municipality" :disabled="!form.department"><option value="">Elige…</option><option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option></select></div>
        <div class="adm-field" style="flex: 1; min-width: 240px"><label for="p-sch">Colegio</label><select id="p-sch" v-model="form.schoolId" :disabled="!form.municipality"><option value="">Elige…</option><option v-for="s in schools" :key="s.id" :value="String(s.id)">{{ s.name }}</option></select></div>
      </div>
      <button type="button" class="adm-btn" style="align-self: flex-start" :disabled="form.name.trim().length < 3" @click="create">Crear paquete</button>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else class="adm-card adm-table-wrap">
      <table class="adm-table">
        <thead><tr><th>Paquete</th><th>Código</th><th>Colegio</th><th class="num">Cuentas</th><th>Vence</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          <tr v-for="p in data?.packages" :key="p.id">
            <td>{{ p.name }}</td>
            <td><code>{{ p.code }}</code></td>
            <td>{{ p.school_name ? `${p.school_name} (${p.municipality})` : '—' }}</td>
            <td class="num">{{ p.accounts }}{{ p.max_accounts ? ` / ${p.max_accounts}` : '' }}<span v-if="p.suspended" class="adm-muted"> · {{ p.suspended }} bloqueadas</span></td>
            <td>{{ fmt(p.expires_at) }}</td>
            <td><span class="adm-badge" :class="p.status === 'active' ? 'ok' : 'off'">{{ p.status === 'active' ? 'Activo' : 'Bloqueado' }}</span></td>
            <td>
              <div style="display: flex; gap: 6px; white-space: nowrap">
                <NuxtLink :to="`/admin/usuarios?package=${p.id}`" class="adm-btn adm-btn-sm adm-btn-ghost">Ver cuentas</NuxtLink>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="bulkFor = p; bulk.results = []">Crear cuentas</button>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="toggle(p)">{{ p.status === 'active' ? 'Bloquear código' : 'Activar código' }}</button>
              </div>
            </td>
          </tr>
          <tr v-if="!data?.packages.length"><td colspan="7" class="adm-muted">Aún no hay paquetes.</td></tr>
        </tbody>
      </table>
    </section>

    <section v-if="bulkFor" class="adm-card adm-field" style="gap: 10px">
      <h2>Crear cuentas en «{{ bulkFor.name }}»</h2>
      <p class="adm-muted">Una por línea: <code>correo;alias</code>. Máximo 200. Firebase envía a cada correo el enlace para crear su contraseña.</p>
      <div class="adm-field"><label for="b-role">Rol</label><select id="b-role" v-model="bulk.role" style="width: 200px"><option value="student">Estudiantes</option><option value="teacher">Docentes</option></select></div>
      <textarea v-model="bulk.text" rows="8" placeholder="ana.perez@colegio.edu.co;Ana_P&#10;luis.gomez@colegio.edu.co;LuisG" aria-label="Lista de cuentas" style="font-family: monospace" />
      <div class="adm-row" style="align-items: center">
        <button type="button" class="adm-btn" :disabled="bulk.busy || !parsed.length" @click="createAccounts">{{ bulk.busy ? 'Creando…' : `Crear ${parsed.length} cuentas` }}</button>
        <button type="button" class="adm-btn adm-btn-ghost" @click="bulkFor = null">Cerrar</button>
      </div>
      <table v-if="bulk.results.length" class="adm-table">
        <thead><tr><th>Correo</th><th>Resultado</th></tr></thead>
        <tbody>
          <tr v-for="r in bulk.results" :key="r.email"><td>{{ r.email }}</td><td :style="{ color: r.ok ? '#166534' : '#991b1b' }">{{ r.ok ? '✔' : '✘' }} {{ r.message }}</td></tr>
        </tbody>
      </table>
    </section>
  </div>
</template>
