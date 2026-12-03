<script setup lang="ts">
/** "Mis grupos" en el perfil del estudiante: unirse con código, ver tareas y salir. */
type Group = {
  id: string
  name: string
  teacherAlias: string
  assignments: { slug: string; title: string; dueDate: string | null; pct: number; completed: boolean; overdue: boolean }[]
  tests: { key: string; title: string; type: 'diagnostic' | 'mock_exam'; dueDate: string | null; pct: number | null; done: boolean; overdue: boolean }[]
  refuerzos: { competencia: string; lessonTitle: string; courseTitle: string; link: string; completed: boolean }[]
}
const { data: groups, refresh } = await useFetch<Group[]>('/api/groups/mine', { default: () => [] })
const code = ref('')
const msg = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const busy = ref(false)

async function join() {
  msg.value = null
  busy.value = true
  try {
    const res = await $fetch<{ group: { name: string } }>('/api/groups/join', { method: 'POST', body: { code: code.value } })
    msg.value = { tone: 'success', text: `¡Te uniste a "${res.group.name}"!` }
    code.value = ''
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
async function leave(g: Group) {
  if (!confirm(`¿Salir del grupo "${g.name}"? Tu docente dejará de ver tu avance. Tu progreso no se borra.`)) return
  await $fetch(`/api/groups/${g.id}/membership`, { method: 'DELETE' })
  await refresh()
}
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
const testLink = (t: { key: string; type: string }) => (t.type === 'diagnostic' ? `/diagnostico?prueba=${t.key}` : `/simulacros/${t.key}`)
</script>

<template>
  <section class="pixel-frame flex flex-col gap-4 p-6" aria-labelledby="mis-grupos">
    <h2 id="mis-grupos" class="text-lg font-bold">Mis grupos</h2>

    <ul v-if="groups.length" class="flex flex-col gap-3">
      <li v-for="g in groups" :key="g.id" class="rounded border-2 border-border p-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <p class="font-bold">{{ g.name }} <span class="text-sm font-normal text-muted">· docente: {{ g.teacherAlias }}</span></p>
          <button type="button" class="text-xs underline text-muted hover:text-danger" @click="leave(g)">Salir del grupo</button>
        </div>
        <ul v-if="g.assignments.length" class="mt-3 flex flex-col gap-2">
          <li v-for="a in g.assignments" :key="a.slug" class="flex flex-wrap items-center gap-3">
            <NuxtLink :to="`/cursos/${a.slug}`" class="flex-1 hover:text-accent">{{ a.title }}</NuxtLink>
            <span v-if="a.dueDate" class="text-xs" :class="a.overdue ? 'font-bold text-warning' : 'text-muted'">
              {{ a.overdue ? 'Venció el' : 'Para el' }} {{ fmt(a.dueDate) }}
            </span>
            <span class="text-sm font-bold" :class="a.completed ? 'text-accent' : ''">{{ a.completed ? '✓ Completo' : `${a.pct}%` }}</span>
          </li>
        </ul>
        <p v-else-if="!g.tests.length && !g.refuerzos.length" class="mt-2 text-sm text-muted">Tu docente aún no ha asignado cursos.</p>
        <div v-if="g.refuerzos.length" class="mt-3 border-t border-border pt-3">
          <p class="text-sm font-bold">💪 Refuerzos para ti</p>
          <ul class="mt-2 flex flex-col gap-2">
            <li v-for="r in g.refuerzos" :key="r.link" class="flex flex-wrap items-center gap-3">
              <NuxtLink :to="r.link" class="flex-1 hover:text-accent">
                {{ r.lessonTitle }} <span class="text-xs text-muted">· {{ r.courseTitle }} · para mejorar en: {{ r.competencia }}</span>
              </NuxtLink>
              <span class="text-sm font-bold" :class="r.completed ? 'text-accent' : ''">{{ r.completed ? '✓ Hecho' : 'Pendiente' }}</span>
            </li>
          </ul>
        </div>
        <ul v-if="g.tests.length" class="mt-3 flex flex-col gap-2 border-t border-border pt-3">
          <li v-for="t in g.tests" :key="t.key" class="flex flex-wrap items-center gap-3">
            <NuxtLink :to="testLink(t)" class="flex-1 hover:text-accent">📝 {{ t.title }}</NuxtLink>
            <span v-if="t.dueDate" class="text-xs" :class="t.overdue ? 'font-bold text-warning' : 'text-muted'">
              {{ t.overdue ? 'Venció el' : 'Para el' }} {{ fmt(t.dueDate) }}
            </span>
            <span class="text-sm font-bold" :class="t.done ? 'text-accent' : ''">{{ t.done ? `✓ ${t.pct}%` : 'Pendiente' }}</span>
          </li>
        </ul>
      </li>
    </ul>
    <p v-else class="text-sm text-muted">Si tu docente te dio un código de grupo, escríbelo aquí. Solo verá tu alias y tu avance en los cursos y pruebas que asigne.</p>

    <form class="flex flex-wrap items-end gap-3" novalidate @submit.prevent="join">
      <div class="min-w-48 flex-1">
        <UiField v-model="code" label="Código de grupo" hint="8 caracteres, por ejemplo: K7MQ2XTA" autocomplete="off" />
      </div>
      <button class="btn btn-secondary" :disabled="busy || code.trim().length < 8">{{ busy ? 'Uniéndote…' : 'Unirme' }}</button>
    </form>
    <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>
  </section>
</template>
