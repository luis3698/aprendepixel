<script setup lang="ts">
import { COLOMBIA_GRID, GRID_COLS, GRID_ROWS, nivelMapa } from '#shared/utils/colombia-grid'

/** Mapa de Colombia: cómo va la plataforma en cada departamento (mapa de mosaicos + tabla). */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Mapa de Colombia · Administración', robots: 'noindex' })

type Dep = { code: string; name: string; students: number; active30: number; lessons: number; avgPoints: number; accuracy: number | null }
const grade = ref('')
const { data, error, pending } = await useFetch<{ sinUbicacion: number; departamentos: Dep[] }>('/api/admin/map', { query: computed(() => ({ grade: grade.value || undefined })) })

const METRICAS = {
  students: { label: 'Estudiantes', fmt: (d: Dep) => `${d.students}` },
  active30: { label: 'Activos (30 días)', fmt: (d: Dep) => `${d.active30}` },
  activePct: { label: '% de activos', fmt: (d: Dep) => (d.students ? `${Math.round((d.active30 / d.students) * 100)}%` : '—') },
  lessons: { label: 'Lecciones completadas', fmt: (d: Dep) => `${d.lessons}` },
  accuracy: { label: '% de aciertos (30 días)', fmt: (d: Dep) => (d.accuracy === null ? '—' : `${d.accuracy}%`) },
} as const
type Metrica = keyof typeof METRICAS
const metrica = ref<Metrica>('students')
const valor = (d: Dep): number => (metrica.value === 'activePct' ? (d.students ? (d.active30 / d.students) * 100 : 0) : metrica.value === 'accuracy' ? (d.accuracy ?? 0) : d[metrica.value])

const porCodigo = computed(() => new Map((data.value?.departamentos ?? []).map((d) => [d.code, d])))
const max = computed(() => Math.max(0, ...(data.value?.departamentos ?? []).map(valor)))
const elegido = ref<string | null>(null)
const detalle = computed(() => (elegido.value ? porCodigo.value.get(elegido.value) : null))
const orden = computed(() => [...(data.value?.departamentos ?? [])].sort((a, b) => valor(b) - valor(a) || a.name.localeCompare(b.name)))
const sinEstudiantes = computed(() => (data.value?.departamentos ?? []).filter((d) => !d.students).length)
const COLORES = ['#e5e7eb', '#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8']
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Mapa de Colombia</h1>
      <p class="adm-muted">Cómo va AprendePixel en cada departamento. Cada casilla es un departamento ubicado aproximadamente donde está en el mapa; el color indica el valor frente al departamento con más. Solo se usan agregados.</p>
    </div>

    <section class="adm-card adm-row" style="align-items: flex-end">
      <div class="adm-field" style="min-width: 220px">
        <label for="m-met">Qué mostrar</label>
        <select id="m-met" v-model="metrica"><option v-for="(m, k) in METRICAS" :key="k" :value="k">{{ m.label }}</option></select>
      </div>
      <div class="adm-field">
        <label for="m-grade">Grado</label>
        <select id="m-grade" v-model="grade"><option value="">Todos</option><option v-for="g in 11" :key="g" :value="String(g)">{{ g }}.º</option></select>
      </div>
      <p v-if="data" class="adm-muted" style="margin: 0">{{ sinEstudiantes }} departamento(s) sin estudiantes · {{ data.sinUbicacion }} estudiante(s) sin ubicación</p>
    </section>

    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <section v-else-if="data" class="adm-row" style="align-items: flex-start; gap: 20px" :style="pending ? 'opacity:.6' : ''">
      <div class="adm-card" style="flex: 1 1 340px; max-width: 520px">
        <div class="mapa" :style="{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`, gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)` }" role="group" aria-label="Mapa de mosaicos de Colombia">
          <button
            v-for="t in COLOMBIA_GRID"
            :key="t.code"
            type="button"
            class="tile"
            :class="{ sel: elegido === t.code }"
            :style="{
              gridColumn: t.col + 1,
              gridRow: t.row + 1,
              background: COLORES[nivelMapa(porCodigo.get(t.code) ? valor(porCodigo.get(t.code)!) : 0, max)],
              color: nivelMapa(porCodigo.get(t.code) ? valor(porCodigo.get(t.code)!) : 0, max) >= 3 ? '#fff' : '#1f2933',
            }"
            :aria-label="`${porCodigo.get(t.code)?.name ?? t.abbr}: ${porCodigo.get(t.code) ? METRICAS[metrica].fmt(porCodigo.get(t.code)!) : 'sin datos'}`"
            :aria-pressed="elegido === t.code"
            @click="elegido = elegido === t.code ? null : t.code"
          >
            <span class="abbr">{{ t.abbr }}</span>
            <span class="val">{{ porCodigo.get(t.code) ? METRICAS[metrica].fmt(porCodigo.get(t.code)!) : '—' }}</span>
          </button>
        </div>
        <div class="adm-row" style="gap: 6px; margin-top: 12px; align-items: center; font-size: 0.8rem">
          <span class="adm-muted">Menos</span>
          <span v-for="c in COLORES.slice(1)" :key="c" :style="{ background: c, width: '24px', height: '12px', display: 'inline-block', borderRadius: '2px' }" />
          <span class="adm-muted">Más</span>
          <span :style="{ background: COLORES[0], width: '24px', height: '12px', display: 'inline-block', borderRadius: '2px', marginLeft: '12px' }" />
          <span class="adm-muted">Sin datos</span>
        </div>
      </div>

      <div class="adm-field" style="flex: 1 1 300px; gap: 16px">
        <div v-if="detalle" class="adm-card" aria-live="polite">
          <h2 style="margin-top: 0">{{ detalle.name }}</h2>
          <dl class="adm-kpis" style="grid-template-columns: repeat(2, 1fr)">
            <div><dt class="adm-muted">Estudiantes</dt><dd>{{ detalle.students }}</dd></div>
            <div><dt class="adm-muted">Activos (30 días)</dt><dd>{{ detalle.active30 }} <small class="adm-muted">{{ METRICAS.activePct.fmt(detalle) }}</small></dd></div>
            <div><dt class="adm-muted">Lecciones completadas</dt><dd>{{ detalle.lessons }}</dd></div>
            <div><dt class="adm-muted">Puntos promedio</dt><dd>{{ detalle.avgPoints }}</dd></div>
            <div><dt class="adm-muted">Aciertos (30 días)</dt><dd>{{ METRICAS.accuracy.fmt(detalle) }}</dd></div>
          </dl>
        </div>
        <p v-else class="adm-card adm-muted" style="margin: 0">Toca un departamento para ver su detalle.</p>

        <div class="adm-card">
          <div class="adm-table-wrap" style="max-height: 420px; overflow: auto">
            <table class="adm-table">
              <thead><tr><th>Departamento</th><th style="text-align: right">{{ METRICAS[metrica].label }}</th></tr></thead>
              <tbody>
                <tr v-for="d in orden" :key="d.code" :style="elegido === d.code ? 'background:#e0e7ff' : ''" style="cursor: pointer" @click="elegido = d.code">
                  <td>{{ d.name }}</td>
                  <td style="text-align: right; font-weight: 600">{{ METRICAS[metrica].fmt(d) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mapa {
  display: grid;
  gap: 4px;
  aspect-ratio: 6 / 8;
}
.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  border-radius: 6px;
  font-size: 0.72rem;
  line-height: 1.1;
  cursor: pointer;
  min-width: 0;
}
.tile:hover,
.tile:focus-visible {
  border-color: #111827;
}
.tile.sel {
  border-color: #f59e0b;
  box-shadow: 0 0 0 2px #f59e0b;
}
.abbr {
  font-weight: 700;
}
.val {
  font-size: 0.68rem;
  opacity: 0.9;
}
</style>
