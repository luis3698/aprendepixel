<script setup lang="ts">
import { POINT_RULES, SCORING_NOTES, STREAK_RULES } from '#shared/utils/gamification'

useSeoMeta({
  title: 'Puntajes destacados',
  description: 'Ranking mensual e histórico por colegio, municipio y departamento. Participación voluntaria y con alias.',
})

type Board = {
  needsScope: boolean
  scope: 'national' | 'department' | 'municipality' | 'school'
  scopeName: string | null
  period: 'month' | 'all'
  periodLabel?: string
  metric: 'points' | 'days'
  minParticipants: number
  participants: number
  hidden: boolean
  entries: { rank: number; alias: string; avatar: string | null; value: number; isMe: boolean }[]
  me: { rank: number; value: number } | null
  myStatus: 'visitor' | 'private' | 'no_consent' | 'school_only' | 'no_points' | 'listed'
}

const { user } = useAuth()
const route = useRoute()
const router = useRouter()

const state = reactive({
  period: (route.query.periodo === 'historico' ? 'all' : 'month') as 'month' | 'all',
  metric: (route.query.medida === 'dias' ? 'days' : 'points') as 'points' | 'days',
  scope: ((route.query.ambito as string) ?? 'national') as Board['scope'],
  department: '',
  municipality: '',
})
const code = computed(() => (state.scope === 'department' ? state.department : state.scope === 'municipality' ? state.municipality : '') || undefined)
const query = computed(() => ({ period: state.period, metric: state.metric, scope: state.scope, code: code.value }))
watch(query, () =>
  router.replace({ query: { periodo: state.period === 'all' ? 'historico' : undefined, medida: state.metric === 'days' ? 'dias' : undefined, ambito: state.scope === 'national' ? undefined : state.scope } }),
)

const { data: board, status, error, refresh } = await useFetch<Board>('/api/leaderboard', { query })

// Selectores de ubicación (opcionales: por defecto se usa la del perfil).
const { data: departments } = await useFetch<{ code: string; name: string }[]>('/api/geo/departments', { default: () => [] })
const municipalities = ref<{ code: string; name: string }[]>([])
watch(
  () => state.department,
  async (d) => {
    state.municipality = ''
    municipalities.value = d ? await $fetch('/api/geo/municipalities', { query: { department: d } }) : []
  },
)

const scopes = [
  { value: 'national', label: 'Nacional' },
  { value: 'department', label: 'Departamento' },
  { value: 'municipality', label: 'Municipio' },
  { value: 'school', label: 'Mi colegio' },
] as const
const unit = computed(() => (state.metric === 'points' ? 'puntos' : 'días'))
const statusMsg = computed(() => {
  switch (board.value?.myStatus) {
    case 'private':
      return 'Tu perfil es privado, así que no apareces en los puntajes. Puedes cambiarlo en tu perfil.'
    case 'no_consent':
      return 'Para aparecer debes activar la participación desde tu perfil.'
    case 'school_only':
      return 'Elegiste aparecer solo en el ranking de tu colegio.'
    case 'no_points':
      return board.value?.metric === 'points' ? 'Aún no tienes puntos en este periodo. ¡Completa una lección para sumar!' : 'Aún no tienes días de estudio en este periodo.'
    default:
      return ''
  }
})
const btn = (active: boolean) => (active ? 'btn btn-primary !min-h-10 text-sm' : 'btn btn-secondary !min-h-10 text-sm')
const selectClass = 'min-h-11 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent'
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <h1 class="pixel-title text-lg">Puntajes destacados</h1>
      <p class="max-w-prose text-muted">
        Reconocemos el esfuerzo y la constancia. Participar es voluntario y solo se muestra el alias.
        Son puntajes internos de AprendePixel, no del ICFES.
      </p>
    </header>

    <NuxtLink v-if="user?.roles.includes('student')" to="/ligas" class="pixel-frame flex items-center gap-4 p-4 hover:border-accent">
      <span class="text-3xl" aria-hidden="true">🏆</span>
      <span class="flex-1"><strong>Ligas semanales</strong><span class="block text-sm text-muted">Compite cada semana con estudiantes de tu nivel: sube de Bronce a Diamante.</span></span>
      <span aria-hidden="true">→</span>
    </NuxtLink>

    <!-- Controles -->
    <section class="pixel-frame flex flex-col gap-4 p-4" aria-label="Filtros del ranking">
      <div class="flex flex-wrap gap-x-6 gap-y-3">
        <div role="group" aria-label="Periodo" class="flex flex-wrap gap-2">
          <button type="button" :class="btn(state.period === 'month')" :aria-pressed="state.period === 'month'" @click="state.period = 'month'">Este mes</button>
          <button type="button" :class="btn(state.period === 'all')" :aria-pressed="state.period === 'all'" @click="state.period = 'all'">Histórico</button>
        </div>
        <div role="group" aria-label="Medida" class="flex flex-wrap gap-2">
          <button type="button" :class="btn(state.metric === 'points')" :aria-pressed="state.metric === 'points'" @click="state.metric = 'points'">Puntos</button>
          <button type="button" :class="btn(state.metric === 'days')" :aria-pressed="state.metric === 'days'" @click="state.metric = 'days'">Constancia (días)</button>
        </div>
      </div>
      <div role="group" aria-label="Ámbito" class="flex flex-wrap gap-2">
        <button v-for="s in scopes" :key="s.value" type="button" :class="btn(state.scope === s.value)" :aria-pressed="state.scope === s.value" @click="state.scope = s.value">{{ s.label }}</button>
      </div>
      <div v-if="state.scope === 'department' || state.scope === 'municipality'" class="grid gap-3 sm:grid-cols-2">
        <div class="flex flex-col gap-1">
          <label for="lb-dep" class="text-sm font-bold">Departamento</label>
          <select id="lb-dep" v-model="state.department" :class="selectClass">
            <option value="">{{ user ? 'El de mi perfil' : 'Elige un departamento' }}</option>
            <option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option>
          </select>
        </div>
        <div v-if="state.scope === 'municipality'" class="flex flex-col gap-1">
          <label for="lb-mun" class="text-sm font-bold">Municipio</label>
          <select id="lb-mun" v-model="state.municipality" :class="selectClass" :disabled="!state.department">
            <option value="">{{ state.department ? 'Elige un municipio' : user ? 'El de mi perfil' : 'Primero el departamento' }}</option>
            <option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option>
          </select>
        </div>
      </div>
    </section>

    <UiAlert v-if="error" tone="error">No pudimos cargar el ranking. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>

    <section v-else-if="board" class="pixel-frame flex flex-col gap-4 p-5" aria-live="polite" :aria-busy="status === 'pending'">
      <div v-if="!board.needsScope" class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-xl font-bold">{{ board.scopeName }}</h2>
        <p class="text-sm text-muted">
          <span>{{ board.periodLabel }}</span> · {{ board.metric === 'points' ? 'Puntos' : 'Días de estudio' }} · {{ board.participants }} participantes
        </p>
      </div>

      <!-- Estados -->
      <p v-if="board.needsScope" class="text-muted">
        {{ state.scope === 'school' ? (user ? 'Elige tu colegio en tu perfil para ver este ranking.' : 'Ingresa para ver el ranking de tu colegio.') : 'Elige un lugar para ver su ranking.' }}
      </p>
      <div v-else-if="board.hidden" class="flex flex-col items-center gap-3 py-6 text-center">
        <PixelPixiMascot :size="64" />
        <p class="max-w-md text-muted">
          Este grupo tiene menos de {{ board.minParticipants }} participantes. Para proteger su privacidad no publicamos la lista.
        </p>
      </div>
      <p v-else-if="!board.entries.length" class="py-6 text-center text-muted">Aún no hay participantes en este periodo. ¡Puedes ser el primero!</p>

      <ol v-else class="flex flex-col gap-1">
        <li
          v-for="e in board.entries"
          :key="`${e.rank}-${e.alias}`"
          class="flex items-center gap-3 rounded border-2 px-3 py-2"
          :class="e.isMe ? 'border-accent bg-accent/10' : 'border-transparent'"
        >
          <span class="pixel-title w-10 text-xs" :class="e.rank <= 3 ? 'text-warning' : 'text-muted'">
            <span class="sr-only">Puesto </span>{{ e.rank }}
          </span>
          <PixelAvatar :code="e.avatar" :size="28" />
          <span class="flex-1 truncate font-bold">{{ e.alias }}<span v-if="e.isMe" class="ml-2 text-xs text-accent">(tú)</span></span>
          <span class="font-bold">{{ e.value }} <span class="text-xs font-normal text-muted">{{ unit }}</span></span>
        </li>
      </ol>

      <p v-if="board.me && !board.entries.some((e) => e.isMe)" class="rounded border-2 border-accent p-3 text-sm">
        Tu puesto: <strong>{{ board.me.rank }}</strong> con {{ board.me.value }} {{ unit }}.
      </p>
      <p v-if="statusMsg" class="text-sm text-muted">
        {{ statusMsg }} <NuxtLink v-if="['private', 'no_consent'].includes(board.myStatus)" to="/perfil" class="underline">Ir a mi perfil</NuxtLink>
      </p>
      <p v-if="board.myStatus === 'visitor'" class="text-sm text-muted"><NuxtLink to="/acceso" class="underline">Ingresa</NuxtLink> para ver tu propio progreso.</p>
    </section>

    <!-- Reglas publicadas -->
    <section id="reglas" class="pixel-frame flex flex-col gap-4 p-5" aria-labelledby="reglas-title">
      <h2 id="reglas-title" class="text-xl font-bold">¿Cómo se calculan?</h2>
      <div>
        <h3 class="font-bold">Puntos</h3>
        <ul class="mt-2 flex flex-col gap-1 text-sm">
          <li v-for="r in POINT_RULES" :key="r.code" class="flex justify-between gap-4 border-b border-border py-1">
            <span class="text-muted">{{ r.description }}</span><span class="shrink-0 font-bold text-accent">+{{ r.points }}</span>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold">Rachas</h3>
        <ul class="mt-2 list-disc pl-5 text-sm text-muted">
          <li>{{ STREAK_RULES.qualifying }}</li>
          <li>{{ STREAK_RULES.freezeEarn }}</li>
          <li>{{ STREAK_RULES.freezeUse }}</li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold">Reglas del ranking</h3>
        <ul class="mt-2 list-disc pl-5 text-sm text-muted">
          <li v-for="n in SCORING_NOTES" :key="n">{{ n }}</li>
          <li>Solo aparecen estudiantes que lo eligieron en su perfil; por defecto todos son privados.</li>
          <li>Si un grupo tiene menos de {{ board?.minParticipants ?? 5 }} participantes, no se publica.</li>
        </ul>
      </div>
    </section>
  </div>
</template>
