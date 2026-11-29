<script setup lang="ts">
import type { CourseSummary } from '~/types/learning'

definePageMeta({ middleware: ['auth', 'role'], role: 'teacher' })

type Detail = {
  id: string
  name: string
  joinCode: string
  gradeNumber: number | null
  assignments: { slug: string; title: string; dueDate: string | null; lessonCount: number; avgPct: number; completedCount: number; startedCount: number }[]
  members: { id: string; alias: string; avatar: string | null; joinedAt: string; lastActivityAt: string | null; overallPct: number | null; progress: { slug: string; pct: number; completed: boolean }[] }[]
}
const route = useRoute()
const id = route.params.id as string
const { data: group, error, refresh } = await useFetch<Detail>(`/api/teacher/groups/${id}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Grupo no encontrado', fatal: true })
useSeoMeta({ title: () => group.value?.name ?? 'Grupo' })

const { data: catalog } = await useFetch<CourseSummary[]>('/api/courses', { default: () => [] })
const available = computed(() => catalog.value.filter((c) => !group.value?.assignments.some((a) => a.slug === c.slug)))

const assign = reactive({ slug: '', dueDate: '' })
const msg = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const busy = ref(false)

async function call(fn: () => Promise<unknown>, ok?: string) {
  busy.value = true
  msg.value = null
  try {
    await fn()
    await refresh()
    if (ok) msg.value = { tone: 'success', text: ok }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
const addAssignment = () =>
  call(async () => {
    if (!assign.slug) throw new Error('Elige un curso.')
    await $fetch(`/api/teacher/groups/${id}/assignments`, { method: 'POST', body: { courseSlug: assign.slug, dueDate: assign.dueDate || null } })
    assign.slug = ''
    assign.dueDate = ''
  }, 'Curso asignado.')
const removeAssignment = (slug: string) => call(() => $fetch(`/api/teacher/groups/${id}/assignments/${slug}`, { method: 'DELETE' }), 'Curso quitado del grupo.')
const removeMember = (m: { id: string; alias: string }) => {
  if (!confirm(`¿Retirar a ${m.alias} del grupo? Su progreso personal no se borra.`)) return
  call(() => $fetch(`/api/teacher/groups/${id}/members/${m.id}`, { method: 'DELETE' }), `${m.alias} salió del grupo.`)
}
const regenerate = () => {
  if (!confirm('Se generará un código nuevo y el anterior dejará de funcionar. ¿Continuar?')) return
  call(() => $fetch(`/api/teacher/groups/${id}`, { method: 'PATCH', body: { regenerateCode: true } }), 'Código actualizado.')
}
async function archive() {
  if (!confirm('¿Archivar este grupo? Dejará de aparecer en tu panel y nadie más podrá unirse.')) return
  await $fetch(`/api/teacher/groups/${id}`, { method: 'PATCH', body: { archive: true } })
  await navigateTo('/docente')
}
const copied = ref(false)
async function copyCode() {
  try {
    await navigator.clipboard.writeText(group.value?.joinCode ?? '')
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* el código sigue visible para copiarlo a mano */
  }
}
const fmt = (d: string | null) => (d ? new Date(d.length === 10 ? `${d}T12:00:00Z` : d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) : '—')
const selectClass = 'min-h-12 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent'
</script>

<template>
  <div v-if="group" class="mx-auto flex max-w-5xl flex-col gap-6">
    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/docente" class="underline hover:text-text">Panel docente</NuxtLink> › {{ group.name }}
    </nav>

    <header class="pixel-frame flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
      <div class="flex-1">
        <h1 class="text-3xl font-bold">{{ group.name }}</h1>
        <p class="text-muted">{{ group.members.length }} {{ group.members.length === 1 ? 'estudiante' : 'estudiantes' }}<template v-if="group.gradeNumber"> · {{ group.gradeNumber }}.º grado</template></p>
      </div>
      <div class="flex flex-col items-start gap-2 rounded border-2 border-accent/60 p-4 sm:items-end">
        <p class="text-xs font-bold uppercase text-muted">Código para unirse</p>
        <p class="pixel-title text-lg tracking-widest text-accent">{{ group.joinCode }}</p>
        <div class="flex gap-2">
          <button type="button" class="btn btn-secondary !min-h-9 text-xs" @click="copyCode">{{ copied ? '¡Copiado!' : 'Copiar' }}</button>
          <button type="button" class="btn btn-secondary !min-h-9 text-xs" :disabled="busy" @click="regenerate">Generar otro</button>
        </div>
      </div>
    </header>
    <UiAlert v-if="route.query.nuevo && !group.members.length" tone="info">
      Grupo creado. Comparte el código <strong>{{ group.joinCode }}</strong>: tus estudiantes lo escriben en su perfil, en "Mis grupos".
    </UiAlert>
    <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>

    <!-- Exportar el avance -->
    <section v-if="group.members.length" class="pixel-frame flex flex-col gap-3 p-5 sm:flex-row sm:items-center" aria-labelledby="exportar-title">
      <div class="flex-1">
        <h2 id="exportar-title" class="font-bold">Exportar el avance</h2>
        <p class="text-sm text-muted">Solo incluye alias y avance; nunca correos ni datos personales.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a :href="`/api/teacher/groups/${id}/export.csv`" class="btn btn-secondary" download>Descargar Excel (CSV)</a>
        <NuxtLink :to="`/docente/informe/${id}`" class="btn btn-secondary">Informe en PDF</NuxtLink>
      </div>
    </section>

    <!-- Cursos asignados -->
    <section class="pixel-frame p-5" aria-labelledby="asignados">
      <h2 id="asignados" class="font-bold">Cursos asignados</h2>
      <ul v-if="group.assignments.length" class="mt-3 flex flex-col gap-2">
        <li v-for="a in group.assignments" :key="a.slug" class="flex flex-wrap items-center gap-3 rounded border-2 border-border p-3">
          <div class="min-w-48 flex-1">
            <NuxtLink :to="`/cursos/${a.slug}`" class="font-bold hover:text-accent">{{ a.title }}</NuxtLink>
            <p class="text-xs text-muted">
              Fecha límite: {{ fmt(a.dueDate) }} · {{ a.startedCount }} empezaron · {{ a.completedCount }} terminaron
            </p>
          </div>
          <div class="w-40">
            <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="a.avgPct" aria-valuemin="0" aria-valuemax="100" :aria-label="`Promedio del grupo en ${a.title}`">
              <div class="h-full bg-accent" :style="{ width: `${a.avgPct}%` }" />
            </div>
            <p class="text-xs text-muted">Promedio: {{ a.avgPct }}%</p>
          </div>
          <button type="button" class="text-sm underline text-muted hover:text-danger" :disabled="busy" @click="removeAssignment(a.slug)">Quitar</button>
        </li>
      </ul>
      <p v-else class="mt-2 text-sm text-muted">Aún no has asignado cursos.</p>

      <form class="mt-4 grid gap-3 border-t-2 border-border pt-4 sm:grid-cols-[1fr_180px_auto] sm:items-end" @submit.prevent="addAssignment">
        <div class="flex flex-col gap-1.5">
          <label for="a-course" class="font-bold">Asignar un curso</label>
          <select id="a-course" v-model="assign.slug" :class="selectClass" required>
            <option value="" disabled>Elige un curso</option>
            <option v-for="c in available" :key="c.slug" :value="c.slug">{{ c.title }} ({{ c.areaTeen }}, {{ c.grades[0] }}.º–{{ c.grades.at(-1) }}.º)</option>
          </select>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="a-due" class="font-bold">Fecha límite (opcional)</label>
          <input id="a-due" v-model="assign.dueDate" type="date" :class="selectClass">
        </div>
        <button class="btn btn-primary" :disabled="busy || !assign.slug">Asignar</button>
      </form>
    </section>

    <!-- Estudiantes -->
    <section class="pixel-frame p-5" aria-labelledby="estudiantes">
      <h2 id="estudiantes" class="font-bold">Estudiantes</h2>
      <p v-if="!group.members.length" class="mt-2 text-sm text-muted">Nadie se ha unido todavía.</p>
      <div v-else class="mt-3 overflow-x-auto">
        <table class="w-full min-w-[560px] text-sm">
          <caption class="sr-only">Avance de cada estudiante en los cursos asignados</caption>
          <thead>
            <tr class="text-left text-muted">
              <th scope="col" class="py-2 pr-3 font-normal">Estudiante</th>
              <th v-for="a in group.assignments" :key="a.slug" scope="col" class="py-2 pr-3 font-normal">{{ a.title }}</th>
              <th scope="col" class="py-2 pr-3 font-normal">Última actividad</th>
              <th scope="col" class="py-2"><span class="sr-only">Acciones</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in group.members" :key="m.id" class="border-t border-border">
              <th scope="row" class="py-2 pr-3 text-left font-bold">
                <span class="flex items-center gap-2"><PixelAvatar :code="m.avatar" :size="24" />{{ m.alias }}</span>
              </th>
              <td v-for="p in m.progress" :key="p.slug" class="py-2 pr-3">
                <span :class="p.completed ? 'font-bold text-accent' : p.pct ? '' : 'text-muted'">{{ p.completed ? '✓ Completo' : `${p.pct}%` }}</span>
              </td>
              <td class="py-2 pr-3 text-muted">{{ fmt(m.lastActivityAt) }}</td>
              <td class="py-2 text-right">
                <button type="button" class="text-xs underline text-muted hover:text-danger" :disabled="busy" :aria-label="`Retirar a ${m.alias}`" @click="removeMember(m)">Retirar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <button type="button" class="self-start text-sm underline text-muted hover:text-danger" @click="archive">Archivar grupo</button>
  </div>
</template>
