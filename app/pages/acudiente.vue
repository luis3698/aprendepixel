<script setup lang="ts">
import { ETIQUETA_ALERTA, type TipoAlerta } from '#shared/utils/alerts'

definePageMeta({ middleware: ['auth', 'role'], role: 'guardian' })
useSeoMeta({ title: 'Panel de acudiente' })

type Student = {
  id: string
  alias: string
  avatar: string | null
  grade: number | null
  schoolName: string | null
  rankingVisibility: 'private' | 'school' | 'public'
  points: { total: number; month: number }
  level: { level: number; title: string }
  streak: { current: number; best: number; status: string }
  activeDaysLast7: number
  lastActivityAt: string | null
  courses: { slug: string; title: string; completed: boolean; pct: number }[]
  diagnostic: { title: string; pct: number; at: string } | null
  alertas: { kind: TipoAlerta; message: string; createdAt: string }[]
  semana: { diasEstudiados: number; lecciones: number; logros: string[]; pruebas: { titulo: string; pct: number }[]; sugerencia: string; desde: string; hasta: string }
}
const route = useRoute()
const { user } = useAuth()
const { data: students, refresh } = await useFetch<Student[]>('/api/guardian/students', { default: () => [] })

const code = ref('')
const msg = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const busy = ref(false)

async function link() {
  msg.value = null
  busy.value = true
  try {
    await $fetch('/api/guardian/link', { method: 'POST', body: { code: code.value } })
    code.value = ''
    await refresh()
    msg.value = { tone: 'success', text: '¡Listo! Ya puedes acompañar su progreso.' }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
async function setVisibility(s: Student, value: Student['rankingVisibility']) {
  msg.value = null
  try {
    await $fetch(`/api/guardian/students/${s.id}/privacy`, { method: 'PATCH', body: { rankingVisibility: value } })
    await refresh()
    msg.value = { tone: 'success', text: `Privacidad de ${s.alias} actualizada.` }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
async function unlink(s: Student) {
  if (!confirm(`¿Desvincularte de ${s.alias}? Dejarás de ver su progreso. Para volver a acompañarlo necesitarás su código.`)) return
  await $fetch(`/api/guardian/students/${s.id}`, { method: 'DELETE' })
  await refresh()
}
const visibilityOptions = [
  { value: 'private', label: 'Privado' },
  { value: 'school', label: 'Solo su colegio' },
  { value: 'public', label: 'Público' },
] as const
const iconoAlerta: Record<TipoAlerta, string> = { inactividad: '💤', racha: '🔥', desempeno: '📉' }
const fechaCorta = (d: string) => new Date(d.length === 10 ? `${d}T12:00:00` : d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
const streakText = (s: Student['streak']) =>
  s.status === 'done_today' ? 'estudió hoy' : s.status === 'pending_today' ? 'aún no estudia hoy' : s.status === 'broken' ? 'racha reiniciada' : 'sin racha'
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6">
    <UiAlert v-if="route.query.verificado" tone="success">¡Correo verificado! Tu cuenta de acudiente está activa.</UiAlert>
    <header class="flex flex-col gap-2">
      <p class="pixel-title text-xs text-accent">Panel de acudiente</p>
      <h1 class="text-3xl font-bold">Hola, {{ user?.profile?.alias }}</h1>
      <p class="max-w-prose text-muted">Acompaña el aprendizaje de tus estudiantes. Ellos te entregan un código desde su perfil, en "Mis acudientes".</p>
    </header>

    <section class="pixel-frame p-5" aria-labelledby="vincular">
      <h2 id="vincular" class="font-bold">Vincular a un estudiante</h2>
      <form class="mt-3 flex flex-wrap items-end gap-3" novalidate @submit.prevent="link">
        <div class="min-w-48 flex-1"><UiField v-model="code" label="Código del estudiante" hint="8 caracteres. Lo encuentras en el perfil del estudiante, en «Mis acudientes»." autocomplete="off" /></div>
        <button class="btn btn-primary" :disabled="busy || code.trim().length < 8">{{ busy ? 'Vinculando…' : 'Vincular' }}</button>
      </form>
    </section>
    <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>

    <p v-if="!students.length" class="pixel-frame p-6 text-center text-muted">Aún no acompañas a ningún estudiante.</p>

    <article v-for="s in students" :key="s.id" class="pixel-frame flex flex-col gap-5 p-6" :aria-labelledby="`st-${s.id}`">
      <header class="flex flex-wrap items-center gap-4">
        <PixelAvatar :code="s.avatar" :size="56" />
        <div class="flex-1">
          <h2 :id="`st-${s.id}`" class="pixel-title text-sm">{{ s.alias }}</h2>
          <p class="text-sm text-muted">{{ s.grade ? `${s.grade}.º grado` : 'Grado sin definir' }}<template v-if="s.schoolName"> · {{ s.schoolName }}</template></p>
        </div>
        <button type="button" class="btn btn-secondary !min-h-9 text-sm" @click="unlink(s)">Desvincularme</button>
      </header>

      <dl class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded border-2 border-border p-3"><dt class="text-xs text-muted">Nivel</dt><dd class="font-bold">{{ s.level.level }} · {{ s.level.title }}</dd></div>
        <div class="rounded border-2 border-border p-3"><dt class="text-xs text-muted">Puntos este mes</dt><dd class="font-bold">{{ s.points.month }} <span class="text-xs font-normal text-muted">({{ s.points.total }} en total)</span></dd></div>
        <div class="rounded border-2 border-border p-3"><dt class="text-xs text-muted">Racha</dt><dd class="font-bold">{{ s.streak.current }} {{ s.streak.current === 1 ? 'día' : 'días' }} <span class="block text-xs font-normal text-muted">{{ streakText(s.streak) }}</span></dd></div>
        <div class="rounded border-2 border-border p-3"><dt class="text-xs text-muted">Días activos (7 días)</dt><dd class="font-bold">{{ s.activeDaysLast7 }} de 7</dd></div>
      </dl>

      <ul v-if="s.alertas.length" class="flex flex-col gap-2" aria-label="Alertas tempranas">
        <li v-for="(a, i) in s.alertas" :key="i" class="flex flex-wrap items-center gap-2 rounded border-2 border-warning/50 px-3 py-2 text-sm">
          <span aria-hidden="true">{{ iconoAlerta[a.kind] }}</span>
          <strong>{{ ETIQUETA_ALERTA[a.kind] }}</strong>
          <span class="text-muted">{{ a.message }}</span>
          <span class="ml-auto text-xs text-muted">{{ fechaCorta(a.createdAt) }}</span>
        </li>
      </ul>

      <section class="rounded border-2 border-accent/50 p-4" :aria-labelledby="`sem-${s.id}`">
        <h3 :id="`sem-${s.id}`" class="text-sm font-bold">📬 Su semana ({{ fechaCorta(s.semana.desde) }} – {{ fechaCorta(s.semana.hasta) }})</h3>
        <p class="mt-1 text-sm">
          Estudió <strong>{{ s.semana.diasEstudiados }} de 7 días</strong> y completó <strong>{{ s.semana.lecciones }} {{ s.semana.lecciones === 1 ? 'lección' : 'lecciones' }}</strong>.
          <template v-if="s.semana.logros.length"> Logros: {{ s.semana.logros.join(', ') }}.</template>
        </p>
        <p v-if="s.semana.pruebas.length" class="mt-1 text-sm text-muted">Pruebas: {{ s.semana.pruebas.map((p) => `${p.titulo} (${p.pct}%)`).join(' · ') }}</p>
        <p class="mt-2 text-sm"><span aria-hidden="true">💬</span> <strong>Para conversar:</strong> {{ s.semana.sugerencia }}</p>
        <p class="mt-1 text-xs text-muted">Cada domingo en la tarde te enviamos este resumen por notificación.</p>
      </section>

      <div>
        <h3 class="text-sm font-bold">Cursos</h3>
        <ul v-if="s.courses.length" class="mt-2 flex flex-col gap-2">
          <li v-for="c in s.courses" :key="c.slug" class="flex items-center gap-3">
            <span class="flex-1">{{ c.title }}</span>
            <span class="w-28"><span class="block h-2 overflow-hidden rounded-sm bg-bg"><span class="block h-full bg-accent" :style="{ width: `${c.pct}%` }" /></span></span>
            <span class="w-20 text-right text-sm font-bold" :class="c.completed && 'text-accent'">{{ c.completed ? '✓ Completo' : `${c.pct}%` }}</span>
          </li>
        </ul>
        <p v-else class="mt-1 text-sm text-muted">Aún no ha empezado ningún curso.</p>
        <p v-if="s.diagnostic" class="mt-3 text-sm text-muted">Diagnóstico inicial: {{ s.diagnostic.pct }}% ({{ new Date(s.diagnostic.at).toLocaleDateString('es-CO') }}).</p>
      </div>

      <fieldset class="flex flex-col gap-2">
        <legend class="text-sm font-bold">Visibilidad en los puntajes destacados</legend>
        <p class="text-xs text-muted">Solo se muestra su alias. "Privado" es la opción más segura.</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="o in visibilityOptions"
            :key="o.value"
            type="button"
            class="btn !min-h-10 text-sm"
            :class="s.rankingVisibility === o.value ? 'btn-primary' : 'btn-secondary'"
            :aria-pressed="s.rankingVisibility === o.value"
            @click="setVisibility(s, o.value)"
          >
            {{ o.label }}
          </button>
        </div>
      </fieldset>
    </article>
  </div>
</template>
