<script setup lang="ts">
import { jefePara } from '#shared/utils/boss'
type AssessmentSummary = { key: string; title: string; passingScorePct: number; best: { pct: number; passed: boolean } | null } | null
type CourseDetail = {
  slug: string
  title: string
  summary: string
  descriptionHtml: string
  difficulty: number
  estimatedMinutes: number
  isDemo: boolean
  author: string
  license: string
  version: string
  reviewedAt: string | null
  area: { code: string; nameKids: string; nameTeen: string; color: string }
  grades: number[]
  objectives: string[]
  competencies: { code: string; name: string }[]
  prerequisites: { slug: string; title: string }[]
  glossary: { term: string; definitionHtml: string }[]
  modules: { key: string; title: string; summary: string | null; lessons: { key: string; title: string; minutes: number; completed: boolean }[]; quiz: AssessmentSummary }[]
  finalExam: AssessmentSummary
  progress: { enrolled: boolean; completed: boolean; completedLessons: number; totalLessons: number; pct: number; continueLessonKey: string | null } | null
}

const NuxtLink = resolveComponent('NuxtLink')
const route = useRoute()
const slug = route.params.slug as string
const { user } = useAuth()
const { data: course, error } = await useFetch<CourseDetail>(`/api/courses/${slug}`)
// Certificado del curso (solo si está completado). Se carga en el navegador para no frenar la página.
const certificateCode = ref<string | null>(null)
watch(
  () => course.value?.progress?.completed,
  async (done) => {
    if (!done || !user.value || import.meta.server) return
    const res = await $fetch<{ certificates: { code: string; slug: string }[] }>('/api/me/certificates').catch(() => null)
    certificateCode.value = res?.certificates.find((c) => c.slug === course.value?.slug)?.code ?? null
  },
  { immediate: true },
)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado', fatal: true })

useSeoMeta({ title: () => course.value?.title ?? 'Curso', description: () => course.value?.summary })
provideChatContext(() => (course.value ? { kind: 'course', title: course.value.title, text: `${course.value.summary} ${course.value.descriptionHtml.replace(/<[^>]+>/g, ' ')}`.slice(0, 3000) } : null))

const firstLesson = computed(() => course.value?.modules[0]?.lessons[0]?.key)
const cta = computed(() => {
  const c = course.value
  if (!c) return null
  if (!user.value) return { to: { path: '/acceso', query: { volver: `/cursos/${c.slug}` } }, label: 'Ingresa para empezar' }
  const key = c.progress?.continueLessonKey ?? firstLesson.value
  const label = c.progress?.completed ? 'Repasar el curso' : c.progress?.enrolled ? 'Continuar' : 'Empezar curso'
  return { to: `/cursos/${c.slug}/leccion/${key}`, label }
})
const gradeLabel = computed(() => {
  const g = course.value?.grades ?? []
  return g.length === 1 ? `${g[0]}.º` : `${g[0]}.º a ${g.at(-1)}.º`
})
</script>

<template>
  <div v-if="course" class="flex flex-col gap-8">
    <nav aria-label="Ruta de navegación" class="text-sm text-muted">
      <NuxtLink to="/cursos" class="underline hover:text-text">Cursos</NuxtLink> <span aria-hidden="true">›</span> {{ course.title }}
    </nav>

    <header class="pixel-frame grid gap-6 p-6 md:grid-cols-[1fr_auto]" :style="{ borderTopColor: course.area.color, borderTopWidth: '6px' }">
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap items-center gap-2 text-sm font-bold">
          <span :style="{ color: course.area.color }">{{ course.area.nameTeen }}</span>
          <span class="text-muted">· {{ gradeLabel }} grado</span>
          <span v-if="course.isDemo" class="badge-demo">Contenido de demostración</span>
        </div>
        <h1 class="text-3xl font-bold">{{ course.title }}</h1>
        <div class="prose-pixel text-muted" v-html="course.descriptionHtml" />
        <dl class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <div><dt class="inline font-bold text-text">Duración: </dt><dd class="inline">{{ Math.round(course.estimatedMinutes / 60 * 10) / 10 }} h aprox.</dd></div>
          <div><dt class="inline font-bold text-text">Dificultad: </dt><dd class="inline">{{ course.difficulty }} de 5</dd></div>
          <div><dt class="inline font-bold text-text">Lecciones: </dt><dd class="inline">{{ course.modules.reduce((n, m) => n + m.lessons.length, 0) }}</dd></div>
        </dl>
      </div>
      <div class="flex min-w-56 flex-col gap-3 md:items-end">
        <div v-if="course.progress?.enrolled" class="w-full">
          <p class="mb-1 text-sm font-bold">{{ course.progress.completed ? '¡Curso completado!' : `${course.progress.pct}% completado` }}</p>
          <div class="h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="course.progress.pct" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso del curso">
            <div class="h-full bg-accent" :style="{ width: `${course.progress.pct}%` }" />
          </div>
        </div>
        <NuxtLink v-if="cta" :to="cta.to" class="btn btn-primary w-full">{{ cta.label }}</NuxtLink>
        <NuxtLink v-if="course.progress?.completed && certificateCode" :to="`/certificado/${certificateCode}`" class="btn btn-secondary w-full">🏅 Ver mi certificado</NuxtLink>
        <NuxtLink v-if="user" :to="`/cursos/${course.slug}/foro`" class="btn btn-secondary w-full">💬 Foro de preguntas</NuxtLink>
        <ClientOnly>
          <CursosDownloadCourse v-if="user" :slug="course.slug" :lesson-keys="course.modules.flatMap((m) => m.lessons.map((l) => l.key))" />
        </ClientOnly>
      </div>
    </header>

    <div class="grid gap-8 lg:grid-cols-[1fr_320px]">
      <section aria-labelledby="contenido-title" class="flex flex-col gap-4">
        <h2 id="contenido-title" class="pixel-title text-base">Contenido</h2>
        <ol class="flex flex-col gap-4">
          <li v-for="(m, mi) in course.modules" :key="m.key" class="pixel-frame p-5">
            <h3 class="text-lg font-bold"><span class="text-accent">Módulo {{ mi + 1 }}.</span> {{ m.title }}</h3>
            <p v-if="m.summary" class="mt-1 text-sm text-muted">{{ m.summary }}</p>
            <ol class="mt-4 flex flex-col gap-1">
              <li v-for="l in m.lessons" :key="l.key">
                <component
                  :is="user ? NuxtLink : 'span'"
                  :to="user ? `/cursos/${course.slug}/leccion/${l.key}` : undefined"
                  class="flex items-center gap-3 rounded px-3 py-2"
                  :class="user && 'hover:bg-surface-2'"
                >
                  <span :class="l.completed ? 'text-accent' : 'text-border'" aria-hidden="true">{{ l.completed ? '■' : '□' }}</span>
                  <span class="flex-1">{{ l.title }}</span>
                  <span class="text-xs text-muted">{{ l.minutes }} min</span>
                  <span class="sr-only">{{ l.completed ? '(completada)' : '' }}</span>
                </component>
              </li>
              <li v-if="m.quiz">
                <component :is="user ? NuxtLink : 'span'" :to="user ? `/cursos/${course.slug}/evaluacion/${m.quiz.key}` : undefined" class="flex items-center gap-3 rounded px-3 py-2 font-bold" :class="user && 'hover:bg-surface-2'">
                  <span :class="m.quiz.best?.passed ? 'text-accent' : 'text-warning'" aria-hidden="true">★</span>
                  <span class="flex-1">{{ m.quiz.title }}<span class="block text-xs font-normal text-muted">⚔️ Jefe: {{ jefePara(m.quiz.key).nombre }}{{ m.quiz.best?.passed ? ' · ¡vencido!' : '' }}</span></span>
                  <span v-if="m.quiz.best" class="text-xs" :class="m.quiz.best.passed ? 'text-accent' : 'text-muted'">Mejor: {{ m.quiz.best.pct }}%</span>
                </component>
              </li>
            </ol>
          </li>
          <li v-if="course.finalExam" class="pixel-frame flex flex-col gap-2 p-5 sm:flex-row sm:items-center">
            <div class="flex-1">
              <h3 class="text-lg font-bold">🏆 {{ course.finalExam.title }}</h3>
              <p class="text-sm text-muted">Necesitas {{ course.finalExam.passingScorePct }}% para aprobar. Puedes intentarlo las veces que quieras.</p>
            </div>
            <NuxtLink v-if="user" :to="`/cursos/${course.slug}/evaluacion/${course.finalExam.key}`" class="btn btn-secondary">
              {{ course.finalExam.best ? `Mejor: ${course.finalExam.best.pct}% · Intentar` : 'Presentar' }}
            </NuxtLink>
          </li>
        </ol>
      </section>

      <aside class="flex flex-col gap-4">
        <section class="pixel-frame p-5">
          <h2 class="font-bold">Lo que aprenderás</h2>
          <ul class="mt-3 flex flex-col gap-2 text-sm">
            <li v-for="o in course.objectives" :key="o" class="flex gap-2"><span class="text-accent" aria-hidden="true">✓</span>{{ o }}</li>
          </ul>
        </section>
        <section v-if="course.competencies.length" class="pixel-frame p-5">
          <h2 class="font-bold">Competencias relacionadas</h2>
          <ul class="mt-3 flex flex-col gap-1 text-sm text-muted">
            <li v-for="c in course.competencies" :key="c.code">{{ c.name }}</li>
          </ul>
          <p class="mt-3 text-xs text-muted">Referencia a competencias evaluadas por Saber 11. Este curso no es material oficial del ICFES.</p>
        </section>
        <details v-if="course.glossary.length" class="pixel-frame p-5">
          <summary class="cursor-pointer font-bold">📖 Glosario ({{ course.glossary.length }} términos)</summary>
          <div class="mt-4"><CursosGlossaryList :terms="course.glossary" /></div>
        </details>
        <section v-if="course.prerequisites.length" class="pixel-frame p-5">
          <h2 class="font-bold">Antes de empezar</h2>
          <ul class="mt-2 text-sm">
            <li v-for="p in course.prerequisites" :key="p.slug"><NuxtLink :to="`/cursos/${p.slug}`" class="underline">{{ p.title }}</NuxtLink></li>
          </ul>
        </section>
        <p class="text-xs text-muted">
          Autoría: {{ course.author }} · Licencia {{ course.license }} · Versión {{ course.version }}
          <template v-if="course.reviewedAt"> · Revisado {{ new Date(course.reviewedAt).toLocaleDateString('es-CO') }}</template>
        </p>
      </aside>
    </div>
  </div>
</template>
