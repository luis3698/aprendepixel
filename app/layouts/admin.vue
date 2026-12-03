<script setup lang="ts">
/**
 * Diseño del sitio de administración: sobrio y estándar (sin el estilo retro del sitio de estudiantes).
 * Las clases «adm-*» están definidas abajo y solo aplican dentro de este diseño.
 */
const { user, logout } = useAuth()
const route = useRoute()
const LINKS = [
  { to: '/admin', label: 'Tablero', exact: true },
  { to: '/admin/estudiantes', label: 'Estudiantes' },
  { to: '/admin/mapa', label: 'Mapa de Colombia' },
  { to: '/admin/usuarios', label: 'Usuarios' },
  { to: '/admin/paquetes', label: 'Paquetes de cuentas' },
  { to: '/admin/notificaciones', label: 'Notificaciones' },
  { to: '/admin/contenido', label: 'Contenido' },
  { to: '/admin/certificados', label: 'Certificados' },
  { to: '/admin/solicitudes', label: 'Solicitudes de colegios' },
  { to: '/admin/reportes', label: 'Reportes' },
  { to: '/admin/preguntas', label: 'Banco de preguntas' },
  { to: '/admin/anuncios', label: 'Anuncios' },
  { to: '/admin/encuestas', label: 'Encuestas' },
  { to: '/admin/auditoria', label: 'Auditoría' },
  { to: '/admin/ajustes', label: 'Ajustes del sitio' },
]
const active = (l: { to: string; exact?: boolean }) => (l.exact ? route.path === l.to : route.path.startsWith(l.to))
const showNav = computed(() => route.path !== '/admin/acceso' && !!user.value?.roles.includes('admin'))
useHead({ htmlAttrs: { class: 'admin-html' } })
</script>

<template>
  <div class="adm">
    <header class="adm-top">
      <NuxtLink to="/admin" class="adm-brand">AprendePixel · Administración</NuxtLink>
      <div v-if="showNav" class="adm-top-right">
        <span class="adm-muted">{{ user?.email }}</span>
        <a href="/" target="_blank" class="adm-link">Ver sitio</a>
        <button type="button" class="adm-btn adm-btn-ghost" @click="logout">Cerrar sesión</button>
      </div>
    </header>
    <div class="adm-body">
      <nav v-if="showNav" class="adm-nav" aria-label="Administración">
        <NuxtLink v-for="l in LINKS" :key="l.to" :to="l.to" :class="active(l) && 'is-active'" :aria-current="active(l) ? 'page' : undefined">{{ l.label }}</NuxtLink>
      </nav>
      <main class="adm-main">
        <slot />
      </main>
    </div>
  </div>
</template>

<style>
html.admin-html,
html.admin-html body {
  background: #f4f5f7 !important;
  color: #1f2933;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
}
.adm {
  min-height: 100vh;
  font-size: 15px;
  line-height: 1.5;
}
.adm a {
  color: #1d4ed8;
}
.adm-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 12px 24px;
  background: #fff;
  border-bottom: 1px solid #e1e4e8;
}
.adm-brand {
  font-weight: 700;
  color: #111827 !important;
  text-decoration: none;
}
.adm-top-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.adm-body {
  display: flex;
  min-height: calc(100vh - 57px);
}
.adm-nav {
  width: 230px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid #e1e4e8;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.adm-nav a {
  padding: 8px 12px;
  border-radius: 6px;
  color: #374151;
  text-decoration: none;
}
.adm-nav a:hover {
  background: #f3f4f6;
}
.adm-nav a.is-active {
  background: #e0e7ff;
  color: #1e3a8a;
  font-weight: 600;
}
.adm-main {
  flex: 1;
  min-width: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.adm h1 {
  font-size: 1.5rem;
  font-weight: 700;
}
.adm h2 {
  font-size: 1.1rem;
  font-weight: 600;
}
.adm-muted {
  color: #6b7280;
  font-size: 0.875rem;
}
.adm-card {
  background: #fff;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  padding: 16px;
}
.adm-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
}
.adm-kpi strong {
  display: block;
  font-size: 1.6rem;
}
.adm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 6px;
  border: 1px solid #1d4ed8;
  background: #1d4ed8;
  color: #fff;
  font-weight: 500;
  cursor: pointer;
}
.adm-btn:hover {
  background: #1e40af;
}
.adm a.adm-btn {
  color: #fff;
  text-decoration: none;
}
.adm a.adm-btn-ghost {
  color: #1f2933;
}
.adm-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.adm-btn-ghost {
  background: #fff;
  color: #1f2933;
  border-color: #d1d5db;
}
.adm-btn-ghost:hover {
  background: #f3f4f6;
}
.adm-btn-danger {
  background: #fff;
  color: #b91c1c;
  border-color: #fca5a5;
}
.adm-btn-sm {
  padding: 3px 10px;
  font-size: 0.85rem;
}
.adm-input,
.adm select,
.adm textarea {
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 7px 10px;
  background: #fff;
  color: #1f2933;
  font: inherit;
}
.adm-input:focus,
.adm select:focus,
.adm textarea:focus {
  outline: 2px solid #93c5fd;
  border-color: #1d4ed8;
}
.adm label {
  font-weight: 500;
}
.adm-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.adm-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-end;
}
.adm-table-wrap {
  overflow-x: auto;
}
.adm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.adm-table th,
.adm-table td {
  text-align: left;
  padding: 8px 10px;
  border-bottom: 1px solid #eef0f2;
  vertical-align: top;
}
.adm-table th {
  background: #f9fafb;
  font-weight: 600;
  color: #4b5563;
  white-space: nowrap;
}
.adm-table td.num,
.adm-table th.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.adm-badge {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 0.78rem;
  background: #eef2ff;
  color: #3730a3;
  margin: 1px 2px 1px 0;
}
.adm-badge.ok {
  background: #dcfce7;
  color: #166534;
}
.adm-badge.warn {
  background: #fef3c7;
  color: #92400e;
}
.adm-badge.off {
  background: #f3f4f6;
  color: #6b7280;
}
.adm-alert {
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid;
}
.adm-alert.error {
  background: #fef2f2;
  border-color: #fecaca;
  color: #991b1b;
}
.adm-alert.ok {
  background: #f0fdf4;
  border-color: #bbf7d0;
  color: #166534;
}
.adm-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #e1e4e8;
}
.adm-tabs button {
  padding: 8px 14px;
  border: none;
  background: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  color: #4b5563;
}
.adm-tabs button.is-active {
  border-bottom-color: #1d4ed8;
  color: #1d4ed8;
  font-weight: 600;
}
.adm-link {
  color: #1d4ed8;
}
@media (max-width: 800px) {
  .adm-body {
    flex-direction: column;
  }
  .adm-nav {
    width: auto;
    flex-direction: row;
    flex-wrap: wrap;
    border-right: none;
    border-bottom: 1px solid #e1e4e8;
  }
  .adm-main {
    padding: 16px;
  }
}
</style>
