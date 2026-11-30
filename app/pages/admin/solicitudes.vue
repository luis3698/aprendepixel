<script setup lang="ts">
/**
 * Solicitudes de contenido personalizado de los colegios: un colegio pide un curso, ruta o simulacro
 * para ciertos grados; se crea el contenido y se vincula, limitándolo a ese colegio y grados.
 */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Solicitudes de colegios · Administración', robots: 'noindex' })

type Req = {
  id: number
  requested_type: 'course' | 'path' | 'test'
  grade_numbers: string
  title: string
  description: string
  requester_role: string | null
  status: 'received' | 'in_progress' | 'delivered' | 'rejected'
  notes: string | null
  created_at: string
  school_name: string
  municipality: string
  department: string
  course_slug: string | null
  course_title: string | null
  path_slug: string | null
  path_title: string | null
  test_key: string | null
  test_title: string | null
}
const STATUS = { received: 'Recibida', in_progress: 'En proceso', delivered: 'Entregada', rejected: 'Rechazada' } as const
const TYPES = { course: 'Curso', path: 'Ruta', test: 'Simulacro o prueba' } as const
const statusFilter = ref('')
const { data, refresh, error } = await useFetch<{ requests: Req[] }>('/api/admin/requests', { query: computed(() => ({ status: statusFilter.value || undefined })) })
const { data: content } = await useFetch<{ courses: { slug: string; title: string }[]; tests: { key: string; title: string }[]; paths: { slug: string; title: string }[] }>('/api/admin/content')

// ── Nueva solicitud ──
const showForm = ref(false)
const form = reactive({ department: '', municipality: '', schoolId: '', requestedType: 'course' as 'course' | 'path' | 'test', grades: [] as number[], title: '', description: '', requesterRole: '' })
const { data: departments } = await useFetch<{ code: string; name: string }[]>('/api/geo/departments')
const municipalities = ref<{ code: string; name: string }[]>([])
const schools = ref<{ id: number; name: string }[]>([])
watch(() => form.department, async (d) => {
  form.municipality = ''
  municipalities.value = d ? await $fetch('/api/geo/municipalities', { query: { department: d } }) : []
})
watch(() => form.municipality, async (m) => {
  form.schoolId = ''
  schools.value = m ? await $fetch('/api/geo/schools', { query: { municipality: m } }) : []
})
const toggleGrade = (g: number) => (form.grades = form.grades.includes(g) ? form.grades.filter((x) => x !== g) : [...form.grades, g].sort((a, b) => a - b))
const message = ref<{ ok: boolean; text: string } | null>(null)
async function create() {
  message.value = null
  try {
    await $fetch('/api/admin/requests', {
      method: 'POST',
      body: { schoolId: Number(form.schoolId), requestedType: form.requestedType, grades: form.grades, title: form.title, description: form.description, requesterRole: form.requesterRole || undefined },
    })
    Object.assign(form, { title: '', description: '', requesterRole: '', grades: [] })
    showForm.value = false
    message.value = { ok: true, text: 'Solicitud registrada.' }
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}

// ── Actualizar ──
const link = reactive<Record<number, { key: string; restrict: boolean }>>({})
const linkFor = (r: Req) => (link[r.id] ??= { key: '', restrict: true })
const options = (t: Req['requested_type']) =>
  t === 'course'
    ? (content.value?.courses ?? []).map((c) => ({ key: c.slug, title: c.title }))
    : t === 'path'
      ? (content.value?.paths ?? []).map((p) => ({ key: p.slug, title: p.title }))
      : (content.value?.tests ?? []).map((x) => ({ key: x.key, title: x.title }))
async function patch(r: Req, body: Record<string, unknown>, text: string) {
  message.value = null
  try {
    await $fetch(`/api/admin/requests/${r.id}`, { method: 'PATCH', body })
    message.value = { ok: true, text }
    await refresh()
  } catch (e) {
    message.value = { ok: false, text: apiError(e).message }
  }
}
const linked = (r: Req) =>
  r.course_slug
    ? { href: `/admin/contenido/cursos/${r.course_slug}`, title: r.course_title }
    : r.path_slug
      ? { href: `/admin/contenido/rutas/${r.path_slug}`, title: r.path_title }
      : r.test_key
        ? { href: `/admin/contenido/pruebas/${r.test_key}`, title: r.test_title }
        : null
const newHref = (t: Req['requested_type']) => (t === 'course' ? '/admin/contenido/cursos/nuevo' : t === 'path' ? '/admin/contenido/rutas/nuevo' : '/admin/contenido/pruebas/nuevo')
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' })
const gradesText = (g: string) => g.split(',').map((x) => `${x}.º`).join(', ')
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>Solicitudes de colegios</h1>
        <p class="adm-muted">
          Cuando un colegio pide un curso, ruta o simulacro personalizado: registra la solicitud, crea el contenido y vincúlalo.
          Al vincularlo se limita a ese colegio y a los grados pedidos.
        </p>
      </div>
      <button type="button" class="adm-btn" @click="showForm = !showForm">{{ showForm ? 'Cerrar' : '+ Nueva solicitud' }}</button>
    </div>
    <p v-if="message" class="adm-alert" :class="message.ok ? 'ok' : 'error'" role="status">{{ message.text }}</p>

    <section v-if="showForm" class="adm-card adm-field" style="gap: 12px">
      <h2>Nueva solicitud</h2>
      <div class="adm-row">
        <div class="adm-field"><label for="r-dep">Departamento</label><select id="r-dep" v-model="form.department"><option value="">Elige…</option><option v-for="d in departments" :key="d.code" :value="d.code">{{ d.name }}</option></select></div>
        <div class="adm-field"><label for="r-mun">Municipio</label><select id="r-mun" v-model="form.municipality" :disabled="!form.department"><option value="">Elige…</option><option v-for="m in municipalities" :key="m.code" :value="m.code">{{ m.name }}</option></select></div>
        <div class="adm-field" style="flex: 1; min-width: 260px"><label for="r-sch">Colegio</label><select id="r-sch" v-model="form.schoolId" :disabled="!form.municipality"><option value="">Elige…</option><option v-for="s in schools" :key="s.id" :value="String(s.id)">{{ s.name }}</option></select></div>
      </div>
      <div class="adm-row">
        <div class="adm-field"><label for="r-type">¿Qué pide?</label><select id="r-type" v-model="form.requestedType"><option v-for="(l, k) in TYPES" :key="k" :value="k">{{ l }}</option></select></div>
        <div class="adm-field" style="flex: 1"><label for="r-role">Cargo de quien solicita (sin nombres)</label><input id="r-role" v-model="form.requesterRole" class="adm-input" placeholder="Ej.: Coordinación académica"></div>
      </div>
      <fieldset class="adm-field"><legend style="font-weight: 500">Grados</legend>
        <div class="adm-row" style="gap: 10px"><label v-for="g in 11" :key="g" style="font-weight: 400"><input type="checkbox" :checked="form.grades.includes(g)" @change="toggleGrade(g)"> {{ g }}.º</label></div>
      </fieldset>
      <div class="adm-field"><label for="r-title">Título</label><input id="r-title" v-model="form.title" class="adm-input" placeholder="Ej.: Simulacro de matemáticas para 9.º"></div>
      <div class="adm-field"><label for="r-desc">Descripción de lo que necesita el colegio</label><textarea id="r-desc" v-model="form.description" rows="3" /></div>
      <button type="button" class="adm-btn" style="align-self: flex-start" :disabled="!form.schoolId || !form.grades.length" @click="create">Registrar solicitud</button>
    </section>

    <div class="adm-row">
      <div class="adm-field"><label for="r-filter">Estado</label>
        <select id="r-filter" v-model="statusFilter"><option value="">Todas</option><option v-for="(l, k) in STATUS" :key="k" :value="k">{{ l }}</option></select>
      </div>
    </div>
    <p v-if="error" class="adm-alert error">{{ apiError(error).message }}</p>
    <p v-else-if="!data?.requests.length" class="adm-card adm-muted">No hay solicitudes.</p>

    <article v-for="r in data?.requests" :key="r.id" class="adm-card adm-field" style="gap: 10px">
      <div class="adm-row" style="justify-content: space-between">
        <div>
          <h2>{{ r.title }}</h2>
          <p class="adm-muted">{{ TYPES[r.requested_type] }} · {{ gradesText(r.grade_numbers) }} · {{ r.school_name }} ({{ r.municipality }}, {{ r.department }}){{ r.requester_role ? ` · ${r.requester_role}` : '' }} · {{ fmt(r.created_at) }}</p>
        </div>
        <span class="adm-badge" :class="r.status === 'delivered' ? 'ok' : r.status === 'rejected' ? 'off' : 'warn'">{{ STATUS[r.status] }}</span>
      </div>
      <p style="white-space: pre-line">{{ r.description }}</p>
      <p v-if="linked(r)">Contenido: <NuxtLink :to="linked(r)!.href">{{ linked(r)!.title }}</NuxtLink></p>
      <div class="adm-row" style="align-items: flex-end">
        <div class="adm-field" style="flex: 1; min-width: 240px">
          <label :for="`l-${r.id}`">Vincular contenido</label>
          <select :id="`l-${r.id}`" v-model="linkFor(r).key"><option value="">Elige…</option><option v-for="o in options(r.requested_type)" :key="o.key" :value="o.key">{{ o.title }}</option></select>
        </div>
        <label style="font-weight: 400"><input v-model="linkFor(r).restrict" type="checkbox"> Limitar a este colegio y grados</label>
        <button type="button" class="adm-btn adm-btn-ghost" :disabled="!linkFor(r).key" @click="patch(r, { link: { kind: r.requested_type, key: linkFor(r).key, restrict: linkFor(r).restrict } }, 'Contenido vinculado.')">Vincular</button>
        <NuxtLink :to="newHref(r.requested_type)" class="adm-btn adm-btn-ghost">Crear {{ TYPES[r.requested_type].toLowerCase() }}</NuxtLink>
      </div>
      <div class="adm-row" style="align-items: center">
        <span class="adm-muted">Cambiar estado:</span>
        <button v-for="(l, k) in STATUS" :key="k" type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="r.status === k" @click="patch(r, { status: k }, `Solicitud marcada como ${l.toLowerCase()}.`)">{{ l }}</button>
      </div>
    </article>
  </div>
</template>
