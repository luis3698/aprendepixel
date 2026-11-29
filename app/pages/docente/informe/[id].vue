<script setup lang="ts">
/** Informe imprimible (PDF) del avance de un grupo. Solo alias y porcentajes. */
definePageMeta({ middleware: ['auth', 'role'], role: 'teacher' })

type Detail = {
  id: string
  name: string
  gradeNumber: number | null
  assignments: { slug: string; title: string; dueDate: string | null; lessonCount: number; avgPct: number; completedCount: number; startedCount: number }[]
  tests: { key: string; title: string; type: string; dueDate: string | null; submittedCount: number; avgPct: number | null }[]
  members: {
    id: string
    alias: string
    joinedAt: string
    lastActivityAt: string | null
    overallPct: number | null
    progress: { slug: string; pct: number; completed: boolean }[]
    tests: { key: string; pct: number | null; late: boolean }[]
  }[]
}
const route = useRoute()
const id = route.params.id as string
const { data: group, error } = await useFetch<Detail>(`/api/teacher/groups/${id}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Grupo no encontrado', fatal: true })
useSeoMeta({ title: () => `Informe: ${group.value?.name ?? 'grupo'}`, robots: 'noindex' })

const { user } = useAuth()
const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' }) : '—')
const today = fmt(new Date().toISOString())
function printPdf() {
  window.print()
}
const overallAvg = computed(() => {
  const v = group.value?.members.map((m) => m.overallPct).filter((x): x is number => x !== null) ?? []
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null
})
</script>

<template>
  <div v-if="group" class="mx-auto flex max-w-5xl flex-col gap-6">
    <div class="no-print flex flex-wrap items-center justify-between gap-3">
      <NuxtLink :to="`/docente/grupos/${id}`" class="underline text-muted hover:text-text">← Volver al grupo</NuxtLink>
      <div class="flex flex-wrap gap-3">
        <a :href="`/api/teacher/groups/${id}/export.csv`" class="btn btn-secondary" download>Descargar Excel (CSV)</a>
        <button type="button" class="btn btn-primary" @click="printPdf">Descargar PDF / Imprimir</button>
      </div>
    </div>
    <p class="no-print -mt-3 text-xs text-muted">Para guardarlo como PDF, en la ventana de impresión elige «Guardar como PDF».</p>

    <article class="report flex flex-col gap-6">
      <header class="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#14532d] pb-3">
        <div>
          <p class="report-brand">AprendePixel · Informe de avance</p>
          <h1 class="text-2xl font-bold">{{ group.name }}</h1>
          <p class="text-sm">
            {{ group.members.length }} {{ group.members.length === 1 ? 'estudiante' : 'estudiantes' }}<template v-if="group.gradeNumber"> · {{ group.gradeNumber }}.º grado</template>
            · Docente: {{ user?.profile?.alias }}
          </p>
        </div>
        <p class="text-sm">Generado el {{ today }}</p>
      </header>

      <section aria-labelledby="resumen-title">
        <h2 id="resumen-title" class="report-h2">Resumen por curso</h2>
        <p v-if="!group.assignments.length" class="text-sm">Este grupo aún no tiene cursos asignados.</p>
        <table v-else class="report-table">
          <thead>
            <tr><th>Curso</th><th>Fecha límite</th><th>Promedio</th><th>Empezaron</th><th>Completaron</th></tr>
          </thead>
          <tbody>
            <tr v-for="a in group.assignments" :key="a.slug">
              <td>{{ a.title }}</td>
              <td>{{ fmt(a.dueDate) }}</td>
              <td>{{ a.avgPct }} %</td>
              <td>{{ a.startedCount }}/{{ group.members.length }}</td>
              <td>{{ a.completedCount }}/{{ group.members.length }}</td>
            </tr>
          </tbody>
        </table>
        <table v-if="group.tests.length" class="report-table mt-3">
          <thead>
            <tr><th>Prueba</th><th>Fecha límite</th><th>Promedio</th><th>La presentaron</th></tr>
          </thead>
          <tbody>
            <tr v-for="t in group.tests" :key="t.key">
              <td>{{ t.title }}</td>
              <td>{{ fmt(t.dueDate) }}</td>
              <td>{{ t.avgPct === null ? '—' : `${t.avgPct} %` }}</td>
              <td>{{ t.submittedCount }}/{{ group.members.length }}</td>
            </tr>
          </tbody>
        </table>
        <p v-if="overallAvg !== null" class="mt-2 text-sm"><strong>Avance general promedio del grupo:</strong> {{ overallAvg }} %</p>
      </section>

      <section aria-labelledby="detalle-title">
        <h2 id="detalle-title" class="report-h2">Avance por estudiante</h2>
        <table class="report-table">
          <thead>
            <tr>
              <th>Estudiante</th>
              <th v-for="a in group.assignments" :key="a.slug">{{ a.title }}</th>
              <th v-for="t in group.tests" :key="t.key">Prueba: {{ t.title }}</th>
              <th>General</th>
              <th>Última actividad</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in group.members" :key="m.id">
              <td>{{ m.alias }}</td>
              <td v-for="p in m.progress" :key="p.slug">{{ p.completed ? '✔ 100 %' : `${p.pct} %` }}</td>
              <td v-for="t in m.tests" :key="t.key">{{ t.pct === null ? 'Pendiente' : `${t.pct} %${t.late ? ' (tarde)' : ''}` }}</td>
              <td><strong>{{ m.overallPct ?? '—' }}<template v-if="m.overallPct !== null"> %</template></strong></td>
              <td>{{ fmt(m.lastActivityAt) }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <footer class="border-t border-[#14532d] pt-2 text-xs">
        Informe interno de AprendePixel con fines pedagógicos. Solo incluye alias elegidos por los estudiantes; no contiene datos personales.
      </footer>
    </article>
  </div>
</template>

<style scoped>
.report {
  background: #fbfdf9;
  color: #0b120e;
  padding: clamp(16px, 3vw, 32px);
  border: 4px solid #14532d;
}
.report-brand {
  font-family: var(--font-pixel);
  font-size: 10px;
  color: #14532d;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.report-h2 {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 8px;
}
.report-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}
.report-table th,
.report-table td {
  border: 1px solid #94a3b8;
  padding: 4px 8px;
  text-align: left;
}
.report-table th {
  background: #dcfce7;
}
.report-table tbody tr:nth-child(even) {
  background: #f1f5f9;
}
@media (max-width: 640px) {
  .report {
    overflow-x: auto;
  }
}
</style>

<style>
@media print {
  @page {
    size: A4 landscape;
    margin: 10mm;
  }
  body {
    background: #fff !important;
  }
  body * {
    visibility: hidden;
  }
  .report,
  .report * {
    visibility: visible;
  }
  .report {
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    border: none;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .report-table tr {
    break-inside: avoid;
  }
}
</style>
