<script setup lang="ts">
definePageMeta({ middleware: ['auth', 'role'], role: 'teacher' })
useSeoMeta({ title: 'Panel docente' })

type Group = { id: string; name: string; joinCode: string; members: number; assignments: number; createdAt: string }
const route = useRoute()
const { user } = useAuth()
const { data: groups, refresh } = await useFetch<Group[]>('/api/teacher/groups', { default: () => [] })

const form = reactive({ name: '', gradeNumber: '' })
const error = ref('')
const creating = ref(false)

async function create() {
  error.value = ''
  creating.value = true
  try {
    const res = await $fetch<{ id: string }>('/api/teacher/groups', {
      method: 'POST',
      body: { name: form.name, gradeNumber: form.gradeNumber ? Number(form.gradeNumber) : null },
    })
    await navigateTo(`/docente/grupos/${res.id}?nuevo=1`)
  } catch (e) {
    error.value = apiError(e).message
  } finally {
    creating.value = false
  }
  await refresh()
}
const selectClass = 'min-h-12 w-full rounded border-2 border-border bg-bg px-3 text-text focus:border-accent'
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6">
    <UiAlert v-if="route.query.verificado" tone="success">¡Correo verificado! Tu cuenta docente está activa.</UiAlert>
    <header class="flex flex-col gap-2">
      <p class="pixel-title text-xs text-accent">Panel docente</p>
      <h1 class="text-3xl font-bold">Hola, {{ user?.profile?.alias }}</h1>
      <p class="max-w-prose text-muted">
        Crea un grupo, comparte el código con tu clase y asigna cursos. Verás el avance de quienes se unan
        (solo su alias: nunca su correo ni datos personales).
      </p>
    </header>

    <section class="pixel-frame p-5" aria-labelledby="nuevo-grupo">
      <h2 id="nuevo-grupo" class="font-bold">Crear un grupo</h2>
      <form class="mt-3 grid gap-3 sm:grid-cols-[1fr_180px_auto] sm:items-end" novalidate @submit.prevent="create">
        <UiField v-model="form.name" label="Nombre del grupo" hint="Por ejemplo: 5.º B · Matemáticas" :error="error" />
        <div class="flex flex-col gap-1.5">
          <label for="g-grade" class="font-bold">Grado (opcional)</label>
          <select id="g-grade" v-model="form.gradeNumber" :class="selectClass">
            <option value="">Sin grado</option>
            <option v-for="g in 11" :key="g" :value="String(g)">{{ g }}.º</option>
          </select>
        </div>
        <button class="btn btn-primary" :disabled="creating">{{ creating ? 'Creando…' : 'Crear grupo' }}</button>
      </form>
    </section>

    <section aria-labelledby="mis-grupos" class="flex flex-col gap-3">
      <h2 id="mis-grupos" class="pixel-title text-sm">Mis grupos</h2>
      <p v-if="!groups.length" class="pixel-frame p-6 text-center text-muted">Aún no tienes grupos. Crea el primero arriba.</p>
      <ul v-else class="grid gap-4 sm:grid-cols-2">
        <li v-for="g in groups" :key="g.id" class="pixel-frame relative flex flex-col gap-2 p-5">
          <h3 class="text-lg font-bold">
            <NuxtLink :to="`/docente/grupos/${g.id}`" class="after:absolute after:inset-0 hover:text-accent">{{ g.name }}</NuxtLink>
          </h3>
          <p class="text-sm text-muted">{{ g.members }} {{ g.members === 1 ? 'estudiante' : 'estudiantes' }} · {{ g.assignments }} {{ g.assignments === 1 ? 'curso asignado' : 'cursos asignados' }}</p>
          <p class="text-sm">Código: <span class="pixel-title text-xs text-accent">{{ g.joinCode }}</span></p>
        </li>
      </ul>
    </section>

    <p class="text-xs text-muted">
      Las cuentas docentes de esta versión de demostración no se verifican con la institución. Antes de operar públicamente se requiere un proceso de verificación.
    </p>
  </div>
</template>
