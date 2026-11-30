<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Tablero de administración: totales y desgloses por departamento, municipio, colegio, grado y curso. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Tablero · Administración', robots: 'noindex' })

type Group = { code?: string; id?: number; grade?: number; name?: string; department?: string; municipality?: string; students: number; active30: number; lessons: number; courses_completed: number; avg_points: number }
type Stats = {
  totals: Record<string, number>
  roles: { code: string; n: number }[]
  content: Record<string, number>
  byDepartment: Group[]
  byMunicipality: Group[]
  bySchool: Group[]
  byGrade: Group[]
  byCourse: { slug: string; title: string; status: string; enrolled: number; completed: number }[]
}

const filters = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const query = computed(() => Object.fromEntries(Object.entries(filters.value).filter(([, v]) => v)))
const { data, pending, error } = await useFetch<Stats>('/api/admin/stats', { query })

const n = (v: unknown) => Number(v ?? 0).toLocaleString('es-CO')
const pct = (a: unknown, b: unknown) => (Number(b) ? `${Math.round((Number(a) / Number(b)) * 100)} %` : '—')
const roleCount = (code: string) => data.value?.roles.find((r) => r.code === code)?.n ?? 0
const ROLE_LABELS: Record<string, string> = { student: 'Estudiantes', teacher: 'Docentes', guardian: 'Acudientes', editor: 'Editores', admin: 'Administradores' }
const tab = ref<'department' | 'municipality' | 'school' | 'grade' | 'course'>('department')
const groupRows = computed(() => {
  const d = data.value
  if (!d) return []
  return { department: d.byDepartment, municipality: d.byMunicipality, school: d.bySchool, grade: d.byGrade, course: [] }[tab.value]
})
const groupLabel = (g: Group) =>
  tab.value === 'grade' ? (g.grade ? `${g.grade}.º` : 'Sin grado') : (g.name ?? (tab.value === 'school' ? 'Sin colegio' : 'Sin ubicación'))
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Tablero</h1>
      <p class="adm-muted">Avance de los estudiantes en toda la plataforma. Usa los filtros para ver un departamento, municipio, colegio o grado.</p>
    </div>

    <AdminLiveDashboard />

    <h2 style="margin-top: 8px">Avance de aprendizaje</h2>
    <section class="adm-card"><AdminFilters v-model="filters" /></section>

    <p v-if="error" class="adm-alert error">No pudimos cargar el tablero: {{ apiError(error).message }}</p>
    <template v-else-if="data">
      <section class="adm-kpis" :style="pending ? 'opacity:.6' : ''" aria-label="Indicadores">
        <div class="adm-card adm-kpi"><span class="adm-muted">Estudiantes</span><strong>{{ n(data.totals.students) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Activos (7 días)</span><strong>{{ n(data.totals.active7) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Activos (30 días)</span><strong>{{ n(data.totals.active30) }}</strong><span class="adm-muted">{{ pct(data.totals.active30, data.totals.students) }} del total</span></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Lecciones completadas</span><strong>{{ n(data.totals.lessons) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Cursos completados</span><strong>{{ n(data.totals.courses_completed) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Pruebas presentadas</span><strong>{{ n(data.totals.attempts) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Puntos promedio</span><strong>{{ n(data.totals.avg_points) }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Sin verificar correo</span><strong>{{ n(data.totals.pending) }}</strong></div>
      </section>

      <section class="adm-card adm-row" style="justify-content: space-between">
        <div><span class="adm-muted">Cuentas por rol (toda la plataforma):</span>
          <span v-for="code in ['student', 'teacher', 'guardian', 'editor', 'admin']" :key="code" class="adm-badge">{{ ROLE_LABELS[code] }}: {{ roleCount(code) }}</span>
        </div>
        <div><span class="adm-muted">Contenido:</span>
          <span class="adm-badge ok">{{ data.content.published }} cursos publicados</span>
          <span class="adm-badge warn">{{ data.content.in_progress }} en borrador o revisión</span>
          <span class="adm-badge">{{ data.content.tests }} pruebas</span>
          <span class="adm-badge">{{ data.content.paths }} rutas</span>
          <NuxtLink to="/editor/reportes" class="adm-badge warn">{{ data.content.open_reports }} reportes pendientes</NuxtLink>
          <span class="adm-badge">{{ data.content.groups_active }} grupos activos</span>
        </div>
      </section>

      <section class="adm-card adm-field" style="gap: 12px">
        <div class="adm-tabs" role="tablist" aria-label="Desglose">
          <button v-for="t in ([['department', 'Por departamento'], ['municipality', 'Por municipio'], ['school', 'Por colegio'], ['grade', 'Por grado'], ['course', 'Por curso']] as const)" :key="t[0]" type="button" role="tab" :aria-selected="tab === t[0]" :class="tab === t[0] && 'is-active'" @click="tab = t[0]">
            {{ t[1] }}
          </button>
        </div>
        <div class="adm-table-wrap">
          <table v-if="tab !== 'course'" class="adm-table">
            <thead>
              <tr>
                <th>{{ { department: 'Departamento', municipality: 'Municipio', school: 'Colegio', grade: 'Grado', course: '' }[tab] }}</th>
                <th v-if="tab === 'municipality'">Departamento</th>
                <th v-if="tab === 'school'">Municipio</th>
                <th class="num">Estudiantes</th>
                <th class="num">Activos 30 días</th>
                <th class="num">Lecciones</th>
                <th class="num">Cursos completados</th>
                <th class="num">Puntos promedio</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(g, i) in groupRows" :key="i">
                <td>{{ groupLabel(g) }}</td>
                <td v-if="tab === 'municipality'">{{ g.department ?? '—' }}</td>
                <td v-if="tab === 'school'">{{ g.municipality ?? '—' }}</td>
                <td class="num">{{ n(g.students) }}</td>
                <td class="num">{{ n(g.active30) }} <span class="adm-muted">({{ pct(g.active30, g.students) }})</span></td>
                <td class="num">{{ n(g.lessons) }}</td>
                <td class="num">{{ n(g.courses_completed) }}</td>
                <td class="num">{{ n(g.avg_points) }}</td>
              </tr>
              <tr v-if="!groupRows.length"><td colspan="8" class="adm-muted">Sin estudiantes con estos filtros.</td></tr>
            </tbody>
          </table>
          <table v-else class="adm-table">
            <thead>
              <tr><th>Curso</th><th>Estado</th><th class="num">Inscritos</th><th class="num">Completaron</th><th class="num">% de finalización</th></tr>
            </thead>
            <tbody>
              <tr v-for="c in data.byCourse" :key="c.slug">
                <td><NuxtLink :to="`/admin/contenido/cursos/${c.slug}`">{{ c.title }}</NuxtLink></td>
                <td><span class="adm-badge" :class="c.status === 'published' ? 'ok' : 'warn'">{{ COURSE_STATUS_LABELS[c.status as CourseStatus] ?? c.status }}</span></td>
                <td class="num">{{ n(c.enrolled) }}</td>
                <td class="num">{{ n(c.completed) }}</td>
                <td class="num">{{ pct(c.completed, c.enrolled) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="tab === 'municipality' || tab === 'school'" class="adm-muted">Se muestran los 50 con más estudiantes.</p>
      </section>
    </template>
  </div>
</template>
