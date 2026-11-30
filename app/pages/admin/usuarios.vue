<script setup lang="ts">
/** Todas las cuentas: roles y estado (activar o suspender). */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Usuarios · Administración', robots: 'noindex' })

type Row = { id: string; email: string; alias: string | null; status: string; roles: string | null; created_at: string; last_login_at: string | null }
const ROLES = [
  { code: 'student', label: 'Estudiante' },
  { code: 'teacher', label: 'Docente' },
  { code: 'guardian', label: 'Acudiente' },
  { code: 'editor', label: 'Editor' },
  { code: 'admin', label: 'Administrador' },
] as const
const roleLabel = (c: string) => ROLES.find((r) => r.code === c)?.label ?? c

const { user: me } = useAuth()
const q = ref('')
const search = refDebounced(q, 350)
const role = ref('')
const status = ref('')
const page = ref(1)
watch([search, role, status], () => (page.value = 1))
const query = computed(() => ({ q: search.value || undefined, role: role.value || undefined, status: status.value || undefined, page: page.value }))
const { data, refresh, error } = await useFetch<{ total: number; pageSize: number; users: Row[] }>('/api/admin/users', { query })
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / (data.value?.pageSize ?? 50))))

const message = ref<{ ok: boolean; text: string } | null>(null)
const addRole = reactive<Record<string, string>>({})
async function patch(u: Row, body: Record<string, string>, text: string) {
  message.value = null
  if (body.status === 'suspended' && !confirm(`¿Suspender la cuenta de ${u.alias ?? u.email}? Se cerrarán sus sesiones y no podrá ingresar.`)) return
  if (body.removeRole === 'admin' && !confirm(`¿Quitar el rol de administrador a ${u.alias ?? u.email}?`)) return
  try {
    await $fetch(`/api/admin/users/${u.id}`, { method: 'PATCH', body })
    message.value = { ok: true, text }
    addRole[u.id] = ''
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}
const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' }) : '—')
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Usuarios y roles</h1>
      <p class="adm-muted">Da o quita roles (por ejemplo, editor o administrador) y suspende cuentas. Suspender cierra sus sesiones y la deshabilita en Firebase.</p>
    </div>
    <section class="adm-card adm-row">
      <div class="adm-field" style="flex: 1; min-width: 220px">
        <label for="u-q">Buscar por alias o correo</label>
        <input id="u-q" v-model="q" class="adm-input" type="search">
      </div>
      <div class="adm-field">
        <label for="u-role">Rol</label>
        <select id="u-role" v-model="role"><option value="">Todos</option><option v-for="r in ROLES" :key="r.code" :value="r.code">{{ r.label }}</option></select>
      </div>
      <div class="adm-field">
        <label for="u-status">Estado</label>
        <select id="u-status" v-model="status"><option value="">Todos</option><option value="active">Activa</option><option value="pending">Sin verificar</option><option value="suspended">Suspendida</option></select>
      </div>
    </section>
    <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'" role="status">{{ message.text }}</p>
    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else class="adm-card adm-table-wrap">
      <table class="adm-table">
        <thead><tr><th>Alias</th><th>Correo</th><th>Roles</th><th>Estado</th><th>Creada</th><th>Último ingreso</th><th>Acciones</th></tr></thead>
        <tbody>
          <tr v-for="u in data?.users" :key="u.id">
            <td>{{ u.alias ?? '—' }}</td>
            <td>{{ u.email }}</td>
            <td>
              <span v-for="r in (u.roles ?? '').split(',').filter(Boolean)" :key="r" class="adm-badge">
                {{ roleLabel(r) }}
                <button v-if="!(r === 'admin' && u.email === me?.email)" type="button" class="adm-link" style="border: none; background: none; cursor: pointer" :aria-label="`Quitar rol ${roleLabel(r)}`" @click="patch(u, { removeRole: r }, 'Rol retirado.')">×</button>
              </span>
            </td>
            <td><span class="adm-badge" :class="u.status === 'active' ? 'ok' : u.status === 'pending' ? 'warn' : 'off'">{{ { active: 'Activa', pending: 'Sin verificar', suspended: 'Suspendida' }[u.status] ?? u.status }}</span></td>
            <td>{{ fmt(u.created_at) }}</td>
            <td>{{ fmt(u.last_login_at) }}</td>
            <td>
              <div style="display: flex; gap: 6px; align-items: center; white-space: nowrap">
                <select v-model="addRole[u.id]" :aria-label="`Agregar rol a ${u.alias ?? u.email}`">
                  <option value="">+ Rol…</option>
                  <option v-for="r in ROLES.filter((x) => !(u.roles ?? '').split(',').includes(x.code))" :key="r.code" :value="r.code">{{ r.label }}</option>
                </select>
                <button type="button" class="adm-btn adm-btn-sm" :disabled="!addRole[u.id]" @click="patch(u, { addRole: addRole[u.id]! }, 'Rol agregado.')">Agregar</button>
                <button v-if="u.status === 'active' && u.email !== me?.email" type="button" class="adm-btn adm-btn-sm adm-btn-danger" @click="patch(u, { status: 'suspended' }, 'Cuenta suspendida.')">Suspender</button>
                <button v-else-if="u.status === 'suspended'" type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="patch(u, { status: 'active' }, 'Cuenta reactivada.')">Reactivar</button>
              </div>
            </td>
          </tr>
          <tr v-if="!data?.users.length"><td colspan="7" class="adm-muted">Sin resultados.</td></tr>
        </tbody>
      </table>
    </section>
    <div v-if="pages > 1" class="adm-row" style="align-items: center">
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="page <= 1" @click="page--">← Anterior</button>
      <span class="adm-muted">Página {{ page }} de {{ pages }}</span>
      <button type="button" class="adm-btn adm-btn-ghost" :disabled="page >= pages" @click="page++">Siguiente →</button>
    </div>
  </div>
</template>
