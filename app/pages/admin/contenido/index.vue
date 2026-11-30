<script setup lang="ts">
/** Contenido: cursos, pruebas y rutas, con su estado, origen y público. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Contenido · Administración', robots: 'noindex' })

type C = { slug: string; title: string; status: CourseStatus; version: string; area: string; color: string; grades: string | null; lessons: number; panel: number; audience: number; updated_at: string }
type T = { key: string; title: string; type: string; min_grade: number; max_grade: number; is_published: number; questions: number; panel: number; audience: number }
type P = { slug: string; title: string; status: string; courses: number; panel: number; audience: number }
const { data, error } = await useFetch<{ courses: C[]; tests: T[]; paths: P[] }>('/api/admin/content')
const route = useRoute()
const tab = ref<'courses' | 'tests' | 'paths'>((route.query.tab as 'courses' | 'tests' | 'paths') ?? 'courses')
const q = ref('')
const match = (t: string) => !q.value || t.toLowerCase().includes(q.value.toLowerCase())
const gradeText = (g: string | null) => {
  const n = (g ?? '').split(',').filter(Boolean)
  return !n.length ? '—' : n.length === 1 ? `${n[0]}.º` : `${n[0]}.º–${n[n.length - 1]}.º`
}
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>Contenido</h1>
        <p class="adm-muted">Crea y edita cursos, pruebas y rutas. Los cursos se publican con el flujo de revisión; las pruebas y rutas, con el botón Publicar.</p>
      </div>
      <div class="adm-row">
        <NuxtLink to="/admin/contenido/cursos/nuevo" class="adm-btn">+ Curso</NuxtLink>
        <NuxtLink to="/admin/contenido/pruebas/nuevo" class="adm-btn adm-btn-ghost">+ Prueba</NuxtLink>
        <NuxtLink to="/admin/contenido/rutas/nuevo" class="adm-btn adm-btn-ghost">+ Ruta</NuxtLink>
      </div>
    </div>

    <div class="adm-tabs" role="tablist">
      <button v-for="t in ([['courses', `Cursos (${data?.courses.length ?? 0})`], ['tests', `Pruebas (${data?.tests.length ?? 0})`], ['paths', `Rutas (${data?.paths.length ?? 0})`]] as const)" :key="t[0]" type="button" role="tab" :aria-selected="tab === t[0]" :class="tab === t[0] && 'is-active'" @click="tab = t[0]">{{ t[1] }}</button>
    </div>
    <input v-model="q" class="adm-input" type="search" placeholder="Buscar por título…" aria-label="Buscar por título" style="max-width: 360px">
    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>

    <section v-else class="adm-card adm-table-wrap">
      <table v-if="tab === 'courses'" class="adm-table">
        <thead><tr><th>Curso</th><th>Área</th><th>Grados</th><th class="num">Lecciones</th><th>Estado</th><th>Público</th><th>Origen</th></tr></thead>
        <tbody>
          <tr v-for="c in data?.courses.filter((x) => match(x.title))" :key="c.slug">
            <td><NuxtLink :to="`/admin/contenido/cursos/${c.slug}`">{{ c.title }}</NuxtLink><div class="adm-muted">{{ c.slug }} · v{{ c.version }}</div></td>
            <td>{{ c.area }}</td>
            <td>{{ gradeText(c.grades) }}</td>
            <td class="num">{{ c.lessons }}</td>
            <td><span class="adm-badge" :class="c.status === 'published' ? 'ok' : c.status === 'archived' ? 'off' : 'warn'">{{ COURSE_STATUS_LABELS[c.status] }}</span></td>
            <td><span class="adm-badge" :class="c.audience ? 'warn' : ''">{{ c.audience ? 'Personalizado' : 'Todos' }}</span></td>
            <td class="adm-muted">{{ c.panel ? 'Panel' : 'Archivos' }}</td>
          </tr>
        </tbody>
      </table>
      <table v-else-if="tab === 'tests'" class="adm-table">
        <thead><tr><th>Prueba</th><th>Tipo</th><th>Grados</th><th class="num">Preguntas</th><th>Estado</th><th>Público</th><th>Origen</th></tr></thead>
        <tbody>
          <tr v-for="t in data?.tests.filter((x) => match(x.title))" :key="t.key">
            <td><NuxtLink :to="`/admin/contenido/pruebas/${t.key}`">{{ t.title }}</NuxtLink><div class="adm-muted">{{ t.key }}</div></td>
            <td>{{ t.type === 'diagnostic' ? 'Diagnóstico' : 'Simulacro' }}</td>
            <td>{{ t.min_grade === t.max_grade ? `${t.min_grade}.º` : `${t.min_grade}.º–${t.max_grade}.º` }}</td>
            <td class="num">{{ t.questions }}</td>
            <td><span class="adm-badge" :class="t.is_published ? 'ok' : 'warn'">{{ t.is_published ? 'Publicada' : 'Sin publicar' }}</span></td>
            <td><span class="adm-badge" :class="t.audience ? 'warn' : ''">{{ t.audience ? 'Personalizado' : 'Todos' }}</span></td>
            <td class="adm-muted">{{ t.panel ? 'Panel' : 'Archivos' }}</td>
          </tr>
        </tbody>
      </table>
      <table v-else class="adm-table">
        <thead><tr><th>Ruta</th><th class="num">Cursos</th><th>Estado</th><th>Público</th><th>Origen</th></tr></thead>
        <tbody>
          <tr v-for="p in data?.paths.filter((x) => match(x.title))" :key="p.slug">
            <td><NuxtLink :to="`/admin/contenido/rutas/${p.slug}`">{{ p.title }}</NuxtLink><div class="adm-muted">{{ p.slug }}</div></td>
            <td class="num">{{ p.courses }}</td>
            <td><span class="adm-badge" :class="p.status === 'published' ? 'ok' : p.status === 'archived' ? 'off' : 'warn'">{{ { published: 'Publicada', draft: 'Borrador', archived: 'Archivada' }[p.status] ?? p.status }}</span></td>
            <td><span class="adm-badge" :class="p.audience ? 'warn' : ''">{{ p.audience ? 'Personalizado' : 'Todos' }}</span></td>
            <td class="adm-muted">{{ p.panel ? 'Panel' : 'Archivos' }}</td>
          </tr>
        </tbody>
      </table>
    </section>
    <p class="adm-muted">«Archivos»: viene de la carpeta content/ del proyecto. Al guardarlo aquí pasa a «Panel» y el script de importación ya no lo sobrescribe.</p>
  </div>
</template>
