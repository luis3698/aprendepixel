<script setup lang="ts">
/**
 * Tablero en vivo: conectados ahora, activos por día, por semana, por rol y por colegio.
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
  <section class="live" aria-labelledby="live-title">
    <div class="live-head">
      <h2 id="live-title" class="live-title"><span class="live-dot" aria-hidden="true" /> En vivo</h2>
      <span class="adm-muted" aria-live="polite">Actualizado {{ updated }} · cada 15 s</span>
    </div>
    <p v-if="error" class="adm-alert error">No se pudieron cargar las métricas en vivo.</p>
    <template v-else-if="data">
      <div class="adm-kpis">
        <div class="adm-card adm-kpi live-online">
          <span class="adm-muted">Conectados ahora</span>
          <strong>{{ data.totals.online }}</strong>
          <span class="adm-muted live-note">últimos 5 minutos</span>
        </div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Activos hoy</span><strong>{{ data.totals.today }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Activos 7 días</span><strong>{{ data.totals.week }}</strong></div>
        <div class="adm-card adm-kpi"><span class="adm-muted">Activos 30 días</span><strong>{{ data.totals.month }}</strong></div>
      </div>

      <div class="live-grid">
        <div class="adm-card live-wide">
          <h3 class="live-sub">Usuarios activos por día</h3>
          <AdminChart
            type="line"
            :labels="data.days.map(shortDay)"
            :datasets="dailyDatasets"
            :height="240"
            :summary="`Usuarios activos por día en los últimos 30 días, por rol. Hoy: ${data.totals.today}.`"
          />
        </div>
        <div class="adm-card">
          <h3 class="live-sub">Conectados por rol</h3>
          <AdminChart
            v-if="data.onlineByRole.length"
            type="doughnut"
            :labels="data.onlineByRole.map((r) => ROLE[r.role] ?? r.role)"
            :datasets="[{ label: 'Conectados', data: data.onlineByRole.map((r) => r.n) }]"
            :height="220"
            :summary="data.onlineByRole.map((r) => `${ROLE[r.role] ?? r.role}: ${r.n}`).join(', ')"
          />
          <p v-else class="adm-muted live-empty">Nadie conectado en este momento.</p>
        </div>
        <div class="adm-card">
          <h3 class="live-sub">Activos esta semana por rol</h3>
          <AdminChart
            type="bar"
            :labels="data.weekByRole.map((r) => ROLE[r.role] ?? r.role)"
            :datasets="[{ label: 'Activos', data: data.weekByRole.map((r) => r.n) }]"
            :height="220"
            :summary="data.weekByRole.map((r) => `${ROLE[r.role] ?? r.role}: ${r.n}`).join(', ')"
          />
        </div>
        <div class="adm-card">
          <h3 class="live-sub">Activos esta semana por colegio</h3>
          <AdminChart
            type="bar"
            horizontal
            :labels="data.weekBySchool.map((s) => short(s.school))"
            :datasets="[{ label: 'Activos', data: data.weekBySchool.map((s) => s.n), color: '#0891b2' }]"
            :height="220"
            :summary="data.weekBySchool.map((s) => `${s.school}: ${s.n}`).join(', ')"
          />
        </div>
        <div class="adm-card">
          <h3 class="live-sub">Cuentas nuevas por día</h3>
          <AdminChart
            type="bar"
            :labels="data.days.map(shortDay)"
            :datasets="[{ label: 'Cuentas nuevas', data: signupData, color: '#f59e0b' }]"
            :height="220"
            :summary="`Cuentas nuevas en 30 días: ${signupData.reduce((a, b) => a + b, 0)}.`"
          />
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.live {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.live-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.live-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
.live-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #16a34a;
  box-shadow: 0 0 0 0 rgb(22 163 74 / 0.5);
  animation: live-pulse 2s ease-out infinite;
}
@keyframes live-pulse {
  70% { box-shadow: 0 0 0 8px rgb(22 163 74 / 0); }
  100% { box-shadow: 0 0 0 0 rgb(22 163 74 / 0); }
}
@media (prefers-reduced-motion: reduce) {
  .live-dot { animation: none; }
}
.live-online {
  border-left: 4px solid #16a34a;
}
.live-note {
  font-size: 0.8rem;
}
.live-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 12px;
}
.live-grid > * {
  min-width: 0;
}
.live-wide {
  grid-column: 1 / -1;
}
.live-sub {
  font-size: 0.95rem;
  font-weight: 600;
  margin: 0 0 10px;
}
.live-empty {
  padding: 40px 0;
  text-align: center;
}
</style>
