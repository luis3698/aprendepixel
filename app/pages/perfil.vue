<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Perfil' })

const route = useRoute()
const { user, refresh } = useAuth()
const profile = computed(() => user.value?.profile)

type Learning = {
  reviewDue: number
  coursesStarted: number
  coursesCompleted: number
  lessonsCompleted: number
  courses: { slug: string; title: string; completed: boolean; pct: number; nextLessonKey: string | null }[]
}
const { data: learning } = await useFetch<Learning>('/api/me/learning')
const current = computed(() => learning.value?.courses.find((c) => !c.completed && c.nextLessonKey))

// Invitación al diagnóstico si aún no lo ha presentado.
const { data: diagnostics } = await useFetch<{ tests: { last: unknown }[] }>('/api/tests', { query: { type: 'diagnostic' } })
const diagnosticDone = computed(() => diagnostics.value?.tests.some((t) => t.last) ?? true)

const visibility = ref(profile.value?.rankingVisibility ?? 'private')
const privacyMsg = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const options = [
  { value: 'private', label: 'Privado', text: 'No apareces en los puntajes destacados. (Recomendado)' },
  { value: 'school', label: 'Solo mi colegio', text: 'Tu alias aparece únicamente en el ranking de tu colegio.' },
  { value: 'public', label: 'Público', text: 'Tu alias aparece en los rankings de colegio, municipio, departamento y nacional.' },
] as const

async function savePrivacy() {
  privacyMsg.value = null
  try {
    await $fetch('/api/profile/privacy', { method: 'PATCH', body: { rankingVisibility: visibility.value } })
    await refresh()
    privacyMsg.value = { tone: 'success', text: 'Preferencia guardada.' }
  } catch (e) {
    privacyMsg.value = { tone: 'error', text: apiError(e).message }
  }
}
</script>

<template>
  <div v-if="profile" class="mx-auto flex max-w-3xl flex-col gap-6">
    <UiAlert v-if="route.query.bienvenida" tone="success">
      ¡Perfil listo! Ya puedes explorar los cursos y empezar a aprender.
    </UiAlert>

    <section class="pixel-frame flex flex-col items-center gap-5 p-6 sm:flex-row">
      <PixelAvatar :code="profile.avatarCode" :size="80" :name="`Avatar de ${profile.alias}`" />
      <div class="flex-1 text-center sm:text-left">
        <h1 class="pixel-title text-base">{{ profile.alias }}</h1>
        <p class="mt-2 text-muted">
          {{ profile.gradeNumber ? `${profile.gradeNumber}.º grado` : 'Grado sin definir' }}
          <template v-if="profile.municipalityName"> · {{ profile.municipalityName }}, {{ profile.departmentName }}</template>
        </p>
        <p class="text-sm text-muted">{{ profile.schoolName ?? 'Colegio sin seleccionar' }}</p>
      </div>
      <NuxtLink to="/bienvenida" class="btn btn-secondary">Editar</NuxtLink>
    </section>

    <!-- Continuar estudiando -->
    <section v-if="current" class="pixel-frame flex flex-col gap-3 p-6 sm:flex-row sm:items-center" aria-labelledby="continuar-title">
      <div class="flex-1">
        <h2 id="continuar-title" class="text-sm font-bold uppercase tracking-wide text-accent">Continuar estudiando</h2>
        <p class="mt-1 text-lg font-bold">{{ current.title }}</p>
        <div class="mt-2 h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="current.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`Progreso en ${current.title}`">
          <div class="h-full bg-accent" :style="{ width: `${current.pct}%` }" />
        </div>
        <p class="mt-1 text-xs text-muted">{{ current.pct }}% completado</p>
      </div>
      <NuxtLink :to="`/cursos/${current.slug}/leccion/${current.nextLessonKey}`" class="btn btn-primary">Continuar →</NuxtLink>
    </section>
    <section v-else class="pixel-frame flex flex-col gap-3 p-6 sm:flex-row sm:items-center">
      <p class="flex-1 text-muted">{{ learning?.coursesStarted ? '¡Terminaste tus cursos en curso! Elige un nuevo reto.' : 'Aún no has empezado ningún curso.' }}</p>
      <NuxtLink to="/cursos" class="btn btn-primary">Explorar cursos</NuxtLink>
    </section>

    <section v-if="!diagnosticDone && user?.roles.includes('student')" class="pixel-frame flex flex-col gap-3 border-accent/60 p-5 sm:flex-row sm:items-center">
      <p class="flex-1">
        <strong class="text-accent">¿Por dónde empiezo?</strong> Haz el diagnóstico inicial: 10 preguntas cortas para recomendarte cursos.
        <span class="block text-sm text-muted">No es un examen y no afecta tu progreso.</span>
      </p>
      <NuxtLink to="/diagnostico" class="btn btn-primary">Hacer diagnóstico</NuxtLink>
    </section>

    <section v-if="learning?.reviewDue" class="pixel-frame flex flex-col gap-3 border-info/60 p-5 sm:flex-row sm:items-center">
      <p class="flex-1">
        <strong class="text-info">Repaso:</strong> tienes {{ learning.reviewDue }} {{ learning.reviewDue === 1 ? 'pregunta' : 'preguntas' }} para repasar hoy.
        <span class="block text-sm text-muted">Repasar en el momento justo ayuda a no olvidar.</span>
      </p>
      <NuxtLink to="/repaso" class="btn btn-secondary">Repasar ahora</NuxtLink>
    </section>

    <section v-if="user?.roles.includes('student')" class="pixel-frame flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
      <p class="flex-1">
        <strong class="text-accent">Práctica adaptativa:</strong> preguntas que se ajustan a tu nivel en cada área.
        <span class="block text-sm text-muted">10 preguntas por sesión. Ideal para reforzar lo que más te cuesta.</span>
      </p>
      <NuxtLink to="/practica" class="btn btn-secondary">Practicar</NuxtLink>
    </section>

    <section class="grid grid-cols-2 gap-4" aria-label="Tu progreso">
      <div class="pixel-frame p-5"><p class="text-sm text-muted">Lecciones completadas</p><p class="pixel-title mt-2 text-lg">{{ learning?.lessonsCompleted ?? 0 }}</p></div>
      <div class="pixel-frame p-5"><p class="text-sm text-muted">Cursos completados</p><p class="pixel-title mt-2 text-lg">{{ learning?.coursesCompleted ?? 0 }}/{{ learning?.coursesStarted ?? 0 }}</p></div>
    </section>

    <MotivacionStatsPanel />

    <CuentaAvatarGallery />

    <nav v-if="user?.roles.includes('student')" class="pixel-frame flex flex-wrap gap-3 p-5" aria-label="Mis herramientas de estudio">
      <NuxtLink to="/apuntes" class="btn btn-secondary">📝 Mi cuaderno de apuntes</NuxtLink>
      <NuxtLink to="/plan" class="btn btn-secondary">📅 Mi plan de estudio</NuxtLink>
    </nav>

    <CuentaMyCertificates v-if="user?.roles.includes('student')" />

    <section class="pixel-frame p-6">
      <form class="flex flex-col gap-4" @submit.prevent="savePrivacy">
        <fieldset class="flex flex-col gap-3">
          <legend class="mb-2 text-lg font-bold">Privacidad en puntajes destacados</legend>
          <label v-for="o in options" :key="o.value" class="flex cursor-pointer items-start gap-3 rounded border-2 border-border p-3" :class="visibility === o.value && '!border-accent'">
            <input v-model="visibility" type="radio" name="visibility" :value="o.value" class="mt-1 accent-[var(--color-accent)]">
            <span><strong>{{ o.label }}</strong><span class="block text-sm text-muted">{{ o.text }}</span></span>
          </label>
        </fieldset>
        <p class="text-sm text-muted">Nunca mostramos tu correo, nombre real ni datos de contacto.</p>
        <UiAlert v-if="privacyMsg" :tone="privacyMsg.tone">{{ privacyMsg.text }}</UiAlert>
        <button class="btn btn-primary self-start">Guardar privacidad</button>
      </form>
    </section>

    <template v-if="user?.roles.includes('student')">
      <CuentaMyGroups />
      <CuentaMyGuardians />
    </template>
    <section v-if="user?.roles.some((r) => ['teacher', 'guardian', 'editor', 'admin'].includes(r))" class="pixel-frame flex flex-wrap gap-3 p-5">
      <NuxtLink v-if="user?.roles.includes('teacher')" to="/docente" class="btn btn-secondary">Ir al panel docente</NuxtLink>
      <NuxtLink v-if="user?.roles.includes('guardian')" to="/acudiente" class="btn btn-secondary">Ir al panel de acudiente</NuxtLink>
      <NuxtLink v-if="user?.roles.includes('editor') || user?.roles.includes('admin')" to="/editor/cursos" class="btn btn-secondary">Panel de editores</NuxtLink>
    </section>

    <ClientOnly><CuentaPushSettings /></ClientOnly>

    <CuentaAccountSettings />
  </div>
</template>
