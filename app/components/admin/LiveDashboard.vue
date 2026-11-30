<script setup lang="ts">
/**
 * Tablero en vivo con estética pixel art: conectados ahora, activos por día, por semana, por rol y por colegio.
 * Se actualiza solo cada 15 segundos (mientras la pestaña está visible).
 */
type Live = {
  at: string
  totals: { today: number; week: number; month: number; online: number }
  onlineByRole: { role: string; n: number }[]
  days: string[]
  daily: { day: string; role: string; n: number }[]
  weekByRole: { role: string; n: number }[]
  weekBySchool: { school: string; n: number }[]
  signups: { day: string; n: number }[]
}
const { data, refresh, error } = await useFetch<Live>('/api/admin/live')
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  timer = setInterval(() => {
    if (document.visibilityState === 'visible') refresh()
  }, 15_000)
})
onBeforeUnmount(() => clearInterval(timer))

const ROLE: Record<string, string> = { student: 'Estudiantes', teacher: 'Docentes', guardian: 'Acudientes', editor: 'Editores', admin: 'Administración', 'sin rol': 'Sin rol' }
const shortDay = (d: string) => `${Number(d.slice(8, 10))}/${Number(d.slice(5, 7))}`
const roles = computed(() => [...new Set(data.value?.daily.map((d) => d.role) ?? [])])
const dailyDatasets = computed(() =>
  roles.value.map((r) => ({ label: ROLE[r] ?? r, data: (data.value?.days ?? []).map((day) => data.value?.daily.find((d) => d.day === day && d.role === r)?.n ?? 0) })),
)
const signupData = computed(() => (data.value?.days ?? []).map((day) => data.value?.signups.find((s) => s.day === day)?.n ?? 0))
const short = (s: string) => (s.length > 28 ? `${s.slice(0, 26)}…` : s)
const updated = computed(() => (data.value ? new Date(data.value.at).toLocaleTimeString('es-CO', { timeZone: 'America/Bogota' }) : ''))
</script>

<template>
  <section class="px-dash" aria-labelledby="live-title">
    <div class="px-head">
      <h2 id="live-title" class="px-title">EN VIVO</h2>
      <span class="px-muted" aria-live="polite">Actualizado {{ updated }} · cada 15 s</span>
    </div>
    <p v-if="error" class="px-muted">No se pudieron cargar las métricas en vivo.</p>
    <template v-else-if="data">
      <div class="px-kpis">
        <div class="px-card px-kpi px-online">
          <span class="px-label"><span class="px-dot" aria-hidden="true" /> Conectados ahora</span>
          <strong>{{ data.totals.online }}</strong>
          <span class="px-muted">últimos 5 minutos</span>
        </div>
        <div class="px-card px-kpi"><span class="px-label">Activos hoy</span><strong>{{ data.totals.today }}</strong></div>
        <div class="px-card px-kpi"><span class="px-label">Activos 7 días</span><strong>{{ data.totals.week }}</strong></div>
        <div class="px-card px-kpi"><span class="px-label">Activos 30 días</span><strong>{{ data.totals.month }}</strong></div>
      </div>

      <div class="px-grid">
        <div class="px-card px-wide">
          <h3 class="px-sub">Usuarios activos por día</h3>
          <AdminPixelChart
            type="line"
            :labels="data.days.map(shortDay)"
            :datasets="dailyDatasets"
            :height="240"
            :summary="`Usuarios activos por día en los últimos 30 días, por rol. Hoy: ${data.totals.today}.`"
          />
        </div>
        <div class="px-card">
          <h3 class="px-sub">Conectados por rol</h3>
          <AdminPixelChart
            v-if="data.onlineByRole.length"
            type="doughnut"
            :labels="data.onlineByRole.map((r) => ROLE[r.role] ?? r.role)"
            :datasets="[{ label: 'Conectados', data: data.onlineByRole.map((r) => r.n) }]"
            :height="220"
            :summary="data.onlineByRole.map((r) => `${ROLE[r.role] ?? r.role}: ${r.n}`).join(', ')"
          />
          <p v-else class="px-muted px-empty">Nadie conectado en este momento.</p>
        </div>
        <div class="px-card">
          <h3 class="px-sub">Activos esta semana por rol</h3>
          <AdminPixelChart
            type="bar"
            :labels="data.weekByRole.map((r) => ROLE[r.role] ?? r.role)"
            :datasets="[{ label: 'Activos', data: data.weekByRole.map((r) => r.n) }]"
            :height="220"
            :summary="data.weekByRole.map((r) => `${ROLE[r.role] ?? r.role}: ${r.n}`).join(', ')"
          />
        </div>
        <div class="px-card">
          <h3 class="px-sub">Activos esta semana por colegio</h3>
          <AdminPixelChart
            type="bar"
            horizontal
            :labels="data.weekBySchool.map((s) => short(s.school))"
            :datasets="[{ label: 'Activos', data: data.weekBySchool.map((s) => s.n), color: '#7dd3fc' }]"
            :height="220"
            :summary="data.weekBySchool.map((s) => `${s.school}: ${s.n}`).join(', ')"
          />
        </div>
        <div class="px-card">
          <h3 class="px-sub">Cuentas nuevas por día</h3>
          <AdminPixelChart
            type="bar"
            :labels="data.days.map(shortDay)"
            :datasets="[{ label: 'Cuentas nuevas', data: signupData, color: '#fcd34d' }]"
            :height="220"
            :summary="`Cuentas nuevas en 30 días: ${signupData.reduce((a, b) => a + b, 0)}.`"
          />
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.px-dash {
  background: #0b120e;
  color: #e8f3ec;
  border: 4px solid #4ade80;
  box-shadow: 6px 6px 0 #052e16;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  image-rendering: pixelated;
  background-image: radial-gradient(#17251d 1px, transparent 1px);
  background-size: 8px 8px;
}
.px-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.px-title {
  font-family: 'Press Start 2P', monospace;
  font-size: 14px;
  color: #4ade80;
  text-shadow: 3px 3px 0 #052e16;
}
.px-sub {
  font-family: 'Press Start 2P', monospace;
  font-size: 10px;
  line-height: 1.6;
  color: #d9f99d;
  margin-bottom: 10px;
}
.px-label {
  font-family: 'Press Start 2P', monospace;
  font-size: 9px;
  line-height: 1.6;
  color: #a3b8aa;
}
.px-muted {
  color: #a3b8aa;
  font-size: 0.8rem;
}
.px-card {
  background: #111b15;
  border: 3px solid #2a4033;
  box-shadow: 4px 4px 0 #000;
  padding: 14px;
  min-width: 0;
}
.px-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
}
.px-kpi {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.px-kpi strong {
  font-family: 'Press Start 2P', monospace;
  font-size: 26px;
  color: #4ade80;
  text-shadow: 3px 3px 0 #052e16;
}
.px-online {
  border-color: #4ade80;
}
.px-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  background: #4ade80;
  animation: px-blink 1s steps(2, start) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .px-dot {
    animation: none;
  }
}
@keyframes px-blink {
  to {
    visibility: hidden;
  }
}
.px-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 14px;
}
.px-wide {
  grid-column: 1 / -1;
}
.px-empty {
  padding: 40px 0;
  text-align: center;
}
</style>
