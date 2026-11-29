<script setup lang="ts">
import type { EditorQuestion } from '~/types/learning'

/**
 * Vista de revisión de un curso: acciones del flujo editorial, revisiones automáticas,
 * contenido completo con respuestas e historial.
 */
definePageMeta({ middleware: ['auth', 'role'], role: 'editor' })

type Assessment = { title: string; passingScorePct: number; questions: EditorQuestion[] } | null
type Action = { action: CourseAction; label: string; to: CourseStatus; needsNote: boolean; needsChecks: boolean; hides: boolean; blocker: string | null }
type Detail = {
  course: {
    slug: string
    title: string
    summary: string
    descriptionHtml: string
    status: CourseStatus
    version: string
    author: string
    license: string
    reviewedAt: string | null
    updatedAt: string
    area: string
    areaColor: string
    grades: number[]
  }
  checks: CourseCheck[]
  actions: Action[]
  modules: { key: string; title: string; lessons: { key: string; title: string; minutes: number; contentHtml: string; practice: Assessment }[]; quiz: Assessment }[]
  finalExam: Assessment
  history: { action: string; from: CourseStatus | null; to: CourseStatus; note: string | null; at: string; actor: string }[]
}

const route = useRoute()
const slug = route.params.slug as string
const { data, error, refresh } = await useFetch<Detail>(`/api/editor/courses/${slug}`)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Curso no encontrado', fatal: true })
useSeoMeta({ title: () => `Revisar: ${data.value?.course.title ?? 'curso'}`, robots: 'noindex' })

const note = ref('')
const busy = ref(false)
const message = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const ok = computed(() => checksPass(data.value?.checks ?? []))
const errors = computed(() => data.value?.checks.filter((c) => c.level === 'error') ?? [])
const warnings = computed(() => data.value?.checks.filter((c) => c.level === 'warning') ?? [])
const needsNote = computed(() => data.value?.actions.some((a) => a.needsNote) ?? false)

/** Motivo por el que una acción no se puede usar ahora (o null). */
function disabledReason(a: Action) {
  if (a.blocker) return a.blocker
  if (a.needsChecks && !ok.value) return 'Primero corrige los errores de las revisiones automáticas.'
  if (a.needsNote && note.value.trim().length < 5) return 'Escribe el motivo en la nota.'
  return null
}

async function run(a: Action) {
  if (disabledReason(a)) return
  if (a.hides && !confirm(`«${a.label}»: estudiantes y docentes dejarán de ver este curso hasta que se vuelva a publicar. ¿Continuar?`)) return
  busy.value = true
  message.value = null
  try {
    const res = await $fetch<{ status: CourseStatus }>(`/api/editor/courses/${slug}/status`, { method: 'POST', body: { action: a.action, note: note.value } })
    note.value = ''
    message.value = { tone: 'success', text: `Listo: el curso ahora está «${COURSE_STATUS_LABELS[res.status]}».` }
    await refresh()
  } catch (e) {
    message.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}

const ACTION_LABELS: Record<string, string> = {
  import: 'Importación',
  ...Object.fromEntries(Object.entries(COURSE_TRANSITIONS).map(([k, t]) => [k, t.label])),
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' })
const gradeText = (g: number[]) => (!g.length ? '' : g.length === 1 ? `${g[0]}.º grado` : `${g[0]}.º a ${g[g.length - 1]}.º grado`)
const questionCount = computed(() => {
  const d = data.value
  if (!d) return 0
  const n = (a: Assessment) => a?.questions.length ?? 0
  return d.modules.reduce((s, m) => s + n(m.quiz) + m.lessons.reduce((t, l) => t + n(l.practice), 0), 0) + n(d.finalExam)
})
</script>

<template>
  <div v-if="data" class="mx-auto flex max-w-4xl flex-col gap-6">
    <EditorNav />
    <NuxtLink to="/editor/cursos" class="self-start text-sm text-muted underline hover:text-text">← Todos los cursos</NuxtLink>

    <header class="flex flex-col gap-2">
      <p class="text-sm font-bold" :style="{ color: data.course.areaColor }">{{ data.course.area }} · {{ gradeText(data.course.grades) }}</p>
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-2xl font-bold">{{ data.course.title }}</h1>
        <EditorStatusBadge :status="data.course.status" />
      </div>
      <p class="text-muted">{{ data.course.summary }}</p>
      <p class="text-xs text-muted">
        Versión {{ data.course.version }} · {{ data.course.author }} · Licencia {{ data.course.license }}
        <template v-if="data.course.reviewedAt"> · Revisado el {{ fmt(data.course.reviewedAt) }}</template>
        · {{ questionCount }} preguntas
      </p>
      <NuxtLink v-if="data.course.status === 'published'" :to="`/cursos/${data.course.slug}`" class="self-start text-sm underline">Ver como estudiante →</NuxtLink>
    </header>

    <!-- Flujo editorial -->
    <section class="pixel-frame flex flex-col gap-4 p-5" aria-labelledby="flujo-title">
      <h2 id="flujo-title" class="font-bold">Flujo editorial</h2>
      <ol class="flex flex-wrap items-center gap-2 text-sm" aria-label="Etapas">
        <li v-for="(s, i) in (['draft', 'review', 'published'] as const)" :key="s" class="flex items-center gap-2">
          <span v-if="i" aria-hidden="true" class="text-muted">→</span>
          <span :class="data.course.status === s ? 'font-bold text-accent' : 'text-muted'" :aria-current="data.course.status === s ? 'step' : undefined">{{ COURSE_STATUS_LABELS[s] }}</span>
        </li>
        <li v-if="data.course.status === 'archived'" class="font-bold text-muted">(Archivado)</li>
      </ol>

      <div v-if="data.checks.length" class="flex flex-col gap-2">
        <p class="text-sm font-bold">Revisiones automáticas</p>
        <ul class="flex flex-col gap-1 text-sm">
          <li v-for="(c, i) in errors" :key="`e${i}`" class="text-danger">✘ {{ c.message }}</li>
          <li v-for="(c, i) in warnings" :key="`w${i}`" class="text-warning">⚠ {{ c.message }}</li>
        </ul>
      </div>
      <p v-else class="text-sm text-accent">✔ Las revisiones automáticas no encontraron problemas.</p>

      <label v-if="needsNote" class="flex flex-col gap-1 text-sm">
        <span>Nota para el historial <span class="text-muted">(obligatoria para pedir cambios, despublicar o archivar)</span></span>
        <textarea v-model="note" maxlength="500" rows="2" class="rounded border-2 border-border bg-bg p-2 text-text" placeholder="Ej.: La lección 3 tiene un error en el ejemplo de fracciones." />
      </label>

      <UiAlert v-if="message" :tone="message.tone">{{ message.text }}</UiAlert>

      <div class="flex flex-wrap gap-3">
        <div v-for="a in data.actions" :key="a.action" class="flex flex-col gap-1">
          <button
            type="button"
            class="btn"
            :class="a.action === 'approve' || a.action === 'submit' ? 'btn-primary' : 'btn-secondary'"
            :disabled="busy || !!disabledReason(a)"
            :aria-describedby="disabledReason(a) ? `why-${a.action}` : undefined"
            @click="run(a)"
          >
            {{ a.label }}
          </button>
          <p v-if="disabledReason(a)" :id="`why-${a.action}`" class="max-w-64 text-xs text-muted">{{ disabledReason(a) }}</p>
        </div>
      </div>
      <p class="text-xs text-muted">
        El contenido se edita en <code>content/courses/{{ data.course.slug }}/</code> y se carga con <code>npm run db:seed:content</code>;
        al reimportar, el curso conserva su estado.
      </p>
    </section>

    <!-- Contenido -->
    <section class="flex flex-col gap-4" aria-labelledby="contenido-title">
      <h2 id="contenido-title" class="font-bold">Contenido</h2>
      <details class="pixel-frame p-4">
        <summary class="cursor-pointer font-bold">Descripción del curso</summary>
        <div class="prose-pixel mt-3 !max-w-none" v-html="data.course.descriptionHtml" />
      </details>

      <div v-for="(m, mi) in data.modules" :key="m.key" class="pixel-frame flex flex-col gap-3 p-4">
        <h3 class="font-bold">Módulo {{ mi + 1 }}: {{ m.title }}</h3>
        <details v-for="(l, li) in m.lessons" :key="l.key" class="rounded border-2 border-border p-3">
          <summary class="cursor-pointer">
            <span class="font-bold">{{ mi + 1 }}.{{ li + 1 }} {{ l.title }}</span>
            <span class="text-sm text-muted"> · {{ l.minutes }} min · {{ l.practice?.questions.length ?? 0 }} de práctica</span>
          </summary>
          <div class="prose-pixel mt-3 !max-w-none" v-html="l.contentHtml" />
          <div v-if="l.practice" class="mt-4 flex flex-col gap-3">
            <p class="text-sm font-bold">Práctica</p>
            <EditorQuestionPreview v-for="(q, qi) in l.practice.questions" :key="q.id" :q="q" :index="qi + 1" />
          </div>
        </details>
        <details v-if="m.quiz" class="rounded border-2 border-border p-3">
          <summary class="cursor-pointer font-bold">🏁 {{ m.quiz.title }} <span class="text-sm font-normal text-muted">· {{ m.quiz.questions.length }} preguntas · aprueba con {{ m.quiz.passingScorePct }} %</span></summary>
          <div class="mt-3 flex flex-col gap-3">
            <EditorQuestionPreview v-for="(q, qi) in m.quiz.questions" :key="q.id" :q="q" :index="qi + 1" />
          </div>
        </details>
      </div>

      <details v-if="data.finalExam" class="pixel-frame p-4">
        <summary class="cursor-pointer font-bold">🎓 {{ data.finalExam.title }} <span class="text-sm font-normal text-muted">· {{ data.finalExam.questions.length }} preguntas · aprueba con {{ data.finalExam.passingScorePct }} %</span></summary>
        <div class="mt-3 flex flex-col gap-3">
          <EditorQuestionPreview v-for="(q, qi) in data.finalExam.questions" :key="q.id" :q="q" :index="qi + 1" />
        </div>
      </details>
    </section>

    <!-- Historial -->
    <section class="pixel-frame p-5" aria-labelledby="historial-title">
      <h2 id="historial-title" class="font-bold">Historial</h2>
      <ol v-if="data.history.length" class="mt-3 flex flex-col gap-3">
        <li v-for="(h, i) in data.history" :key="i" class="border-l-4 border-border pl-3 text-sm">
          <p>
            <strong>{{ ACTION_LABELS[h.action] ?? h.action }}</strong>
            <template v-if="h.from !== h.to"> · {{ h.from ? COURSE_STATUS_LABELS[h.from] : 'Nuevo' }} → {{ COURSE_STATUS_LABELS[h.to] }}</template>
          </p>
          <p class="text-xs text-muted">{{ h.actor }} · {{ fmt(h.at) }}</p>
          <p v-if="h.note" class="mt-1 whitespace-pre-line">“{{ h.note }}”</p>
        </li>
      </ol>
      <p v-else class="mt-2 text-sm text-muted">Sin movimientos registrados todavía.</p>
    </section>
  </div>
</template>
