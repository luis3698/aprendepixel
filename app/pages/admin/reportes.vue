<script setup lang="ts">
import type { AdminFilterValue } from '~/types/admin'

/** Reportes descargables: elige el reporte y los filtros, revísalo en pantalla y descárgalo en Excel (CSV) o PDF. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Reportes · Administración', robots: 'noindex' })

const TYPES = {
  students: { label: 'Estudiantes (uno por uno)', hint: 'Alias, correo, grado, colegio, avance, puntos y última actividad.' },
  schools: { label: 'Avance por colegio', hint: 'Estudiantes, activos, lecciones y cursos completados por colegio.' },
  municipalities: { label: 'Avance por municipio', hint: 'Lo mismo, agrupado por municipio.' },
  departments: { label: 'Avance por departamento', hint: 'Lo mismo, agrupado por departamento.' },
  grades: { label: 'Avance por grado', hint: 'Lo mismo, agrupado por grado.' },
  courses: { label: 'Avance por curso', hint: 'Inscritos, completaron y porcentaje de finalización de cada curso.' },
  tests: { label: 'Simulacros y diagnósticos', hint: 'Intentos, promedio y mejor resultado de cada prueba.' },
  activity: { label: 'Actividad diaria (30 días)', hint: 'Estudiantes activos cada día del último mes.' },
} as const
type ReportType = keyof typeof TYPES
type Report = { title: string; columns: string[]; rows: (string | number)[][]; total: number }

const type = ref<ReportType>('schools')
const filters = ref<AdminFilterValue>({ department: '', municipality: '', school: '', grade: '' })
const query = computed(() => Object.fromEntries(Object.entries(filters.value).filter(([, v]) => v)))
const { data, pending, error } = await useFetch<Report>(() => `/api/admin/reports/${type.value}`, { query })
const csvUrl = computed(() => `/api/admin/reports/${type.value}?${new URLSearchParams({ ...query.value, format: 'csv' })}`)
const filterText = computed(() => {
  const parts = Object.entries(query.value).map(([k, v]) => `${{ department: 'Departamento', municipality: 'Municipio', school: 'Colegio', grade: 'Grado' }[k]}: ${v}`)
  return parts.length ? parts.join(' · ') : 'Toda la plataforma'
})
const generated = new Date().toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Bogota' })
const printReport = () => window.print()
const isNum = (v: unknown) => typeof v === 'number' || /^\d+ %$/.test(String(v))
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div class="no-print">
      <h1>Reportes</h1>
      <p class="adm-muted">Elige un reporte, filtra por departamento, municipio, colegio o grado y descárgalo para Excel o guárdalo como PDF.</p>
    </div>

    <section class="adm-card adm-field no-print" style="gap: 12px">
      <div class="adm-field">
        <label for="r-type">Reporte</label>
        <select id="r-type" v-model="type"><option v-for="(t, k) in TYPES" :key="k" :value="k">{{ t.label }}</option></select>
        <span class="adm-muted">{{ TYPES[type].hint }}</span>
      </div>
      <AdminFilters v-model="filters" />
      <div class="adm-row">
        <a :href="csvUrl" class="adm-btn" download>⬇ Descargar para Excel (CSV)</a>
        <button type="button" class="adm-btn adm-btn-ghost" :disabled="!data?.rows.length" @click="printReport">🖨 Imprimir o guardar como PDF</button>
      </div>
      <p class="adm-muted" style="font-size: 0.85rem">Las descargas quedan registradas en la auditoría. Los reportes con datos de estudiantes son confidenciales: compártelos solo con quien deba conocerlos.</p>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else-if="data" class="adm-card report-sheet" :style="pending ? 'opacity:.6' : ''">
      <header class="report-head">
        <div>
          <h2 style="margin: 0">{{ data.title }}</h2>
          <p class="adm-muted" style="margin: 2px 0 0">{{ filterText }} · {{ data.total }} fila(s)</p>
        </div>
        <p class="adm-muted" style="margin: 0; text-align: right">AprendePixel<br>{{ generated }}</p>
      </header>
      <div class="adm-table-wrap">
        <table class="adm-table">
          <thead><tr><th v-for="c in data.columns" :key="c" :class="data.rows[0] && isNum(data.rows[0][data.columns.indexOf(c)]) && 'num'">{{ c }}</th></tr></thead>
          <tbody>
            <tr v-for="(r, i) in data.rows" :key="i">
              <td v-for="(v, j) in r" :key="j" :class="isNum(v) && 'num'">{{ typeof v === 'number' ? v.toLocaleString('es-CO') : v }}</td>
            </tr>
            <tr v-if="!data.rows.length"><td :colspan="data.columns.length" class="adm-muted">No hay datos con estos filtros.</td></tr>
          </tbody>
        </table>
      </div>
      <p v-if="data.total > data.rows.length" class="adm-muted no-print">En pantalla se muestran {{ data.rows.length }} de {{ data.total }} filas; la descarga para Excel las incluye todas.</p>
    </section>
  </div>
</template>

<style scoped>
.report-head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}
</style>

<style>
@media print {
  @page {
    size: A4 landscape;
    margin: 12mm;
  }
  .adm-top,
  .adm-nav,
  .no-print {
    display: none !important;
  }
  .adm-main,
  .adm-body {
    padding: 0 !important;
    display: block !important;
  }
  .report-sheet {
    border: none !important;
  }
  .report-sheet .adm-table-wrap {
    overflow: visible !important;
  }
}
</style>
