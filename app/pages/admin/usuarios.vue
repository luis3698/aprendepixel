<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/**
 * Usuarios: buscar cualquier cuenta (nombre, correo, colegio, rol o paquete), gestionarla una por una
 * (correo, contraseña, roles, bloqueo, eliminación) o en bloque (por colegio, paquete o selección).
 */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Usuarios · Administración', robots: 'noindex' })

type Row = {
  id: string
  email: string
  alias: string | null
  status: string
  roles: string | null
  school_name: string | null
  package_name: string | null
  package_id: string | null
  created_at: string
  last_login_at: string | null
  last_seen_at: string | null
}
const ROLES = [
  { code: 'student', label: 'Estudiante' },
  { code: 'teacher', label: 'Docente' },
  { code: 'guardian', label: 'Acudiente' },
  { code: 'editor', label: 'Editor' },
  { code: 'admin', label: 'Administrador' },
] as const
const roleLabel = (c: string) => ROLES.find((r) => r.code === c)?.label ?? c
const STATUS: Record<string, string> = { active: 'Activa', pending: 'Sin verificar', suspended: 'Bloqueada' }

const { user: me } = useAuth()
const route = useRoute()
const q = ref('')
const search = refDebounced(q, 350)
const role = ref('')
const status = ref('')
const pkg = ref(typeof route.query.package === 'string' ? route.query.package : '')
const geo = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const page = ref(1)
watch([search, role, status, pkg, () => geo.value.school], () => {
  page.value = 1
  selected.value = []
})
const filter = computed(() => ({
  q: search.value || undefined,
  role: role.value || undefined,
  status: status.value || undefined,
  school: geo.value.school ? Number(geo.value.school) : undefined,
  package: pkg.value || undefined,
}))
const { data, refresh, error } = await useFetch<{ total: number; pageSize: number; users: Row[] }>('/api/admin/users', { query: computed(() => ({ ...filter.value, page: page.value })) })
const { data: packages } = await useFetch<{ packages: { id: string; name: string; code: string }[] }>('/api/admin/packages')
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / (data.value?.pageSize ?? 50))))

const message = ref<{ ok: boolean; text: string } | null>(null)
const ok = (text: string) => (message.value = { ok: true, text })
const fail = (e: unknown) => (message.value = { ok: false, text: apiError(e).message })

// ── Gestión individual ──
const open = ref<Row | null>(null)
const manage = reactive({ newEmail: '', sendReset: true, addRole: '', confirmDelete: '' })
function openRow(u: Row) {
  open.value = u
  Object.assign(manage, { newEmail: '', sendReset: true, addRole: '', confirmDelete: '' })
  message.value = null
}
async function act(fn: () => Promise<unknown>, text: string, close = false) {
  message.value = null
  try {
    await fn()
    ok(text)
    await refresh()
    if (close) open.value = null
    else if (open.value) open.value = data.value?.users.find((u) => u.id === open.value!.id) ?? null
  } catch (e) {
    fail(e)
  }
}
const changeEmail = (u: Row) =>
  act(
    () => $fetch(`/api/admin/users/${u.id}/email`, { method: 'POST', body: { newEmail: manage.newEmail, sendReset: manage.sendReset } }),
    manage.sendReset ? `Correo cambiado. Firebase envió al correo nuevo el enlace para crear la contraseña.` : 'Correo cambiado. Se cerraron sus sesiones.',
  )
const sendReset = (u: Row) => act(() => $fetch(`/api/admin/users/${u.id}/reset-password`, { method: 'POST' }), `Firebase envió el enlace de restablecimiento a ${u.email}.`)
const patch = (u: Row, body: Record<string, string>, text: string) => act(() => $fetch(`/api/admin/users/${u.id}`, { method: 'PATCH', body }), text)
const remove = (u: Row) => act(() => $fetch(`/api/admin/users/${u.id}`, { method: 'DELETE', body: { confirm: manage.confirmDelete } }), 'Cuenta eliminada.', true)

// ── En bloque ──
const selected = ref<string[]>([])
const allOnPage = computed({
  get: () => !!data.value?.users.length && data.value.users.every((u) => selected.value.includes(u.id)),
  set: (v: boolean) => (selected.value = v ? (data.value?.users.map((u) => u.id) ?? []) : []),
})
const bulk = reactive({ action: 'suspend' as 'suspend' | 'activate' | 'delete', scope: 'selected' as 'selected' | 'filter', count: null as number | null, confirm: '' })
const WORD = { suspend: 'BLOQUEAR', activate: 'REACTIVAR', delete: 'ELIMINAR' } as const
const bulkBody = (dryRun: boolean) => ({
  action: bulk.action,
  ids: bulk.scope === 'selected' ? selected.value : undefined,
  filter: bulk.scope === 'filter' ? filter.value : {},
  dryRun,
  confirm: bulk.confirm,
})
async function preview() {
  message.value = null
  try {
    bulk.count = (await $fetch<{ count: number }>('/api/admin/users/bulk', { method: 'POST', body: bulkBody(true) })).count
  } catch (e) {
    fail(e)
  }
}
async function applyBulk() {
  await act(async () => {
    const r = await $fetch<{ count: number }>('/api/admin/users/bulk', { method: 'POST', body: bulkBody(false) })
    bulk.count = null
    bulk.confirm = ''
    selected.value = []
    message.value = { ok: true, text: `${r.count} cuentas actualizadas.` }
  }, 'Acción en bloque aplicada.')
}
watch(() => [bulk.action, bulk.scope], () => (bulk.count = null))
const fmt = (d: string | null) => (d ? new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' }) : '—')
const online = (u: Row) => !!u.last_seen_at && Date.now() - new Date(u.last_seen_at).getTime() < 5 * 60_000
</script>

<template>
  <div class="adm-field" style="gap: 18px">
    <div>
      <h1>Usuarios</h1>
      <p class="adm-muted">Busca cualquier cuenta y gestiónala: cambiar correo, restaurar contraseña, roles, bloquear o eliminar. También en bloque por colegio o paquete.</p>
    </div>

    <section class="adm-card adm-field" style="gap: 12px">
      <div class="adm-row">
        <div class="adm-field" style="flex: 1; min-width: 240px">
          <label for="u-q">Buscar por nombre, correo o colegio</label>
          <input id="u-q" v-model="q" class="adm-input" type="search" placeholder="Ej.: Profe_Demo, ana@correo.com, Fe y Alegría…">
        </div>
        <div class="adm-field">
          <label for="u-role">Rol</label>
          <select id="u-role" v-model="role"><option value="">Todos</option><option v-for="r in ROLES" :key="r.code" :value="r.code">{{ r.label }}</option></select>
        </div>
        <div class="adm-field">
          <label for="u-status">Estado</label>
          <select id="u-status" v-model="status"><option value="">Todos</option><option v-for="(l, k) in STATUS" :key="k" :value="k">{{ l }}</option></select>
        </div>
        <div class="adm-field">
          <label for="u-pkg">Paquete</label>
          <select id="u-pkg" v-model="pkg"><option value="">Todos</option><option v-for="p in packages?.packages" :key="p.id" :value="p.id">{{ p.name }} ({{ p.code }})</option></select>
        </div>
      </div>
      <details :open="!!geo.department">
        <summary style="cursor: pointer">Filtrar por colegio</summary>
        <div style="margin-top: 8px"><AdminFilters v-model="geo" /></div>
      </details>
    </section>

    <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'" role="status">{{ message.text }}</p>

    <!-- Acciones en bloque -->
    <section class="adm-card adm-row" style="align-items: flex-end">
      <div class="adm-field">
        <label for="b-action">Acción en bloque</label>
        <select id="b-action" v-model="bulk.action"><option value="suspend">Bloquear</option><option value="activate">Reactivar</option><option value="delete">Eliminar</option></select>
      </div>
      <div class="adm-field">
        <label for="b-scope">Sobre</label>
        <select id="b-scope" v-model="bulk.scope">
          <option value="selected">Las {{ selected.length }} seleccionadas</option>
          <option value="filter" :disabled="!filter.school && !filter.package">Todas las del colegio o paquete filtrado</option>
        </select>
      </div>
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="bulk.scope === 'selected' ? !selected.length : !filter.school && !filter.package" @click="preview">Contar cuentas</button>
      <template v-if="bulk.count !== null">
        <span>Afectará a <strong>{{ bulk.count }}</strong> cuentas (nunca a administradores).</span>
        <input v-model="bulk.confirm" class="adm-input" :placeholder="`Escribe ${WORD[bulk.action]}`" :aria-label="`Escribe ${WORD[bulk.action]} para confirmar`" style="width: 170px">
        <button type="button" class="adm-btn" :class="bulk.action === 'delete' && 'adm-btn-danger'" :disabled="!bulk.count || bulk.confirm.trim().toUpperCase() !== WORD[bulk.action]" @click="applyBulk">Aplicar</button>
      </template>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else class="adm-card adm-table-wrap">
      <p class="adm-muted" style="margin-bottom: 8px">{{ data?.total ?? 0 }} cuentas</p>
      <table class="adm-table">
        <thead>
          <tr>
            <th><input v-model="allOnPage" type="checkbox" aria-label="Seleccionar todas las de esta página"></th>
            <th>Nombre (alias)</th><th>Correo</th><th>Roles</th><th>Colegio</th><th>Paquete</th><th>Estado</th><th>Última actividad</th><th />
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in data?.users" :key="u.id" :style="open?.id === u.id ? 'background:#eef2ff' : ''">
            <td><input v-model="selected" type="checkbox" :value="u.id" :aria-label="`Seleccionar ${u.alias ?? u.email}`"></td>
            <td>{{ u.alias ?? '—' }} <span v-if="online(u)" class="adm-badge ok" title="Conectado en los últimos 5 minutos">● en línea</span></td>
            <td>{{ u.email }}</td>
            <td><span v-for="r in (u.roles ?? '').split(',').filter(Boolean)" :key="r" class="adm-badge">{{ roleLabel(r) }}</span></td>
            <td>{{ u.school_name ?? '—' }}</td>
            <td>{{ u.package_name ?? '—' }}</td>
            <td><span class="adm-badge" :class="u.status === 'active' ? 'ok' : u.status === 'pending' ? 'warn' : 'off'">{{ STATUS[u.status] ?? u.status }}</span></td>
            <td>{{ fmt(u.last_seen_at ?? u.last_login_at) }}</td>
            <td><button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="openRow(u)">Gestionar</button></td>
          </tr>
          <tr v-if="!data?.users.length"><td colspan="9" class="adm-muted">Sin resultados.</td></tr>
        </tbody>
      </table>
    </section>
    <div v-if="pages > 1" class="adm-row" style="align-items: center">
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="page <= 1" @click="page--">← Anterior</button>
      <span class="adm-muted">Página {{ page }} de {{ pages }}</span>
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="page >= pages" @click="page++">Siguiente →</button>
    </div>

    <!-- Panel de gestión -->
    <div v-if="open" class="adm-drawer" role="dialog" aria-modal="true" :aria-label="`Gestionar ${open.alias ?? open.email}`" @keydown.esc="open = null">
      <div class="adm-drawer-panel adm-field" style="gap: 16px">
        <div class="adm-row" style="justify-content: space-between">
          <div>
            <h2>{{ open.alias ?? 'Sin alias' }}</h2>
            <p class="adm-muted">{{ open.email }} · {{ STATUS[open.status] }}</p>
          </div>
          <button type="button" class="adm-btn adm-btn-ghost" @click="open = null">Cerrar</button>
        </div>
        <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'" role="status">{{ message.text }}</p>

        <section class="adm-field" style="gap: 8px">
          <h2>Restaurar contraseña</h2>
          <p class="adm-muted">Firebase envía un enlace para que la persona cree una contraseña nueva. Nadie (ni el administrador) ve la contraseña.</p>
          <button type="button" class="adm-btn adm-btn-ghost" style="align-self: flex-start" @click="sendReset(open)">Enviar enlace al correo actual</button>
        </section>

        <section class="adm-field" style="gap: 8px">
          <h2>Cambiar correo</h2>
          <p class="adm-muted">Úsalo si la persona perdió acceso a su correo. Se cierran sus sesiones.</p>
          <input v-model="manage.newEmail" class="adm-input" type="email" placeholder="correo-nuevo@ejemplo.com" aria-label="Correo nuevo">
          <label style="font-weight: 400"><input v-model="manage.sendReset" type="checkbox"> Enviar al correo nuevo el enlace para crear contraseña</label>
          <button type="button" class="adm-btn" style="align-self: flex-start" :disabled="!manage.newEmail.includes('@')" @click="changeEmail(open)">Cambiar correo</button>
        </section>

        <section class="adm-field" style="gap: 8px">
          <h2>Roles</h2>
          <div class="adm-row" style="gap: 6px">
            <span v-for="r in (open.roles ?? '').split(',').filter(Boolean)" :key="r" class="adm-badge">
              {{ roleLabel(r) }}
              <button v-if="!(r === 'admin' && open.email === me?.email)" type="button" style="border: none; background: none; cursor: pointer" :aria-label="`Quitar rol ${roleLabel(r)}`" @click="patch(open, { removeRole: r }, 'Rol retirado.')">×</button>
            </span>
          </div>
          <div class="adm-row">
            <select v-model="manage.addRole" aria-label="Rol para agregar">
              <option value="">Agregar rol…</option>
              <option v-for="r in ROLES.filter((x) => !(open!.roles ?? '').split(',').includes(x.code))" :key="r.code" :value="r.code">{{ r.label }}</option>
            </select>
            <button type="button" class="adm-btn adm-btn-ghost" :disabled="!manage.addRole" @click="patch(open, { addRole: manage.addRole }, 'Rol agregado.')">Agregar</button>
          </div>
        </section>

        <section v-if="open.email !== me?.email" class="adm-field" style="gap: 8px">
          <h2>Bloquear o eliminar</h2>
          <div class="adm-row">
            <button v-if="open.status === 'active'" type="button" class="adm-btn adm-btn-danger" @click="patch(open, { status: 'suspended' }, 'Cuenta bloqueada: se cerraron sus sesiones y no puede ingresar.')">Bloquear cuenta</button>
            <button v-else-if="open.status === 'suspended'" type="button" class="adm-btn adm-btn-ghost" @click="patch(open, { status: 'active' }, 'Cuenta reactivada.')">Reactivar cuenta</button>
          </div>
          <p class="adm-muted">Eliminar borra la cuenta en Firebase y todos sus datos. No se puede deshacer.</p>
          <div class="adm-row">
            <input v-model="manage.confirmDelete" class="adm-input" placeholder="Escribe ELIMINAR" aria-label="Escribe ELIMINAR para confirmar" style="width: 170px">
            <button type="button" class="adm-btn adm-btn-danger" :disabled="manage.confirmDelete !== 'ELIMINAR'" @click="remove(open)">Eliminar cuenta</button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style>
.adm-drawer {
  position: fixed;
  inset: 0;
  background: rgb(15 23 42 / 0.35);
  display: flex;
  justify-content: flex-end;
  z-index: 50;
}
.adm-drawer-panel {
  width: min(460px, 100%);
  height: 100%;
  overflow-y: auto;
  background: #fff;
  padding: 20px;
  box-shadow: -4px 0 16px rgb(0 0 0 / 0.15);
}
</style>
