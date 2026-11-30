<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Listado de estudiantes con su ubicación y avance. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Estudiantes · Administración', robots: 'noindex' })

type Student = {
  id: number
  email: string
  alias: string
  status: string
  grade: number | null
  school_name: string | null
  municipality_name: string | null
  department_name: string | null
  lessons: number
  courses_completed: number
  attempts: number
  points: number
  last_activity: string | null
  created_at: string
}
const filters = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const q = ref('')
const search = refDebounced(q, 350)
const order = ref<'recent' | 'points' | 'lessons' | 'alias'>('recent')
const page = ref(1)
watch([filters, search, order], () => (page.value = 1), { deep: true })
const query = computed(() => ({ ...Object.fromEntries(Object.entries(filters.value).filter(([, v]) => v)), q: search.value || undefined, order: order.value, page: page.value }))
const { data, pending, error } = await useFetch<{ total: number; page: number; pageSize: number; students: Student[] }>('/api/admin/students', { query })
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / (data.value?.pageSize ?? 50))))
const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' }) : '—')
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Estudiantes</h1>
      <p class="adm-muted">{{ data?.total ?? 0 }} estudiantes con los filtros actuales.</p>
    </div>
    <section class="adm-card adm-field" style="gap: 12px">
      <AdminFilters v-model="filters" />
      <div class="adm-row">
        <div class="adm-field" style="flex: 1; min-width: 220px">
          <label for="s-q">Buscar por alias o correo</label>
          <input id="s-q" v-model="q" class="adm-input" type="search" placeholder="Escribe para buscar…">
        </div>
        <div class="adm-field">
          <label for="s-order">Ordenar por</label>
          <select id="s-order" v-model="order">
            <option value="recent">Actividad reciente</option>
            <option value="points">Puntos</option>
            <option value="lessons">Lecciones completadas</option>
            <option value="alias">Alias</option>
          </select>
        </div>
      </div>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else class="adm-card adm-table-wrap" :style="pending ? 'opacity:.6' : ''">
      <table class="adm-table">
        <thead>
          <tr>
            <th>Alias</th><th>Correo</th><th>Grado</th><th>Colegio</th><th>Municipio</th>
            <th class="num">Lecciones</th><th class="num">Cursos</th><th class="num">Pruebas</th><th class="num">Puntos</th>
            <th>Última actividad</th><th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in data?.students" :key="s.id">
            <td>{{ s.alias }}</td>
            <td>{{ s.email }}</td>
            <td>{{ s.grade ? `${s.grade}.º` : '—' }}</td>
            <td>{{ s.school_name ?? '—' }}</td>
            <td>{{ s.municipality_name ? `${s.municipality_name} (${s.department_name})` : '—' }}</td>
            <td class="num">{{ s.lessons }}</td>
            <td class="num">{{ s.courses_completed }}</td>
            <td class="num">{{ s.attempts }}</td>
            <td class="num">{{ Number(s.points).toLocaleString('es-CO') }}</td>
            <td>{{ fmt(s.last_activity) }}</td>
            <td><span class="adm-badge" :class="s.status === 'active' ? 'ok' : s.status === 'pending' ? 'warn' : 'off'">{{ { active: 'Activa', pending: 'Sin verificar', suspended: 'Suspendida' }[s.status] ?? s.status }}</span></td>
          </tr>
          <tr v-if="!data?.students.length"><td colspan="11" class="adm-muted">No hay estudiantes con estos filtros.</td></tr>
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
