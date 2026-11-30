<script setup lang="ts">
/** Editor de rutas de aprendizaje (cursos en orden). Las nuevas empiezan en borrador. */
definePageMeta({ layout: 'admin', middleware: 'admin' })

type Path = { slug: string; title: string; summary: string; description: string; courses: string[]; status?: string }
const route = useRoute()
const isNew = route.params.slug === 'nuevo'
const slug = String(route.params.slug)
useSeoMeta({ title: isNew ? 'Nueva ruta · Administración' : `Ruta ${slug} · Administración`, robots: 'noindex' })

const path = ref<Path>({ slug: '', title: '', summary: '', description: '', courses: [] })
if (!isNew) {
  const res = await useRequestFetch()<{ data: Path }>(`/api/admin/content/paths/${slug}`).catch(() => null)
  if (!res) throw createError({ statusCode: 404, statusMessage: 'Ruta no encontrada', fatal: true })
  path.value = res.data
}
const published = ref(path.value.status === 'published')
const { data: all } = await useFetch<{ courses: { slug: string; title: string; status: string }[] }>('/api/admin/content')
const titleOf = (s: string) => all.value?.courses.find((c) => c.slug === s)?.title ?? s
const statusOf = (s: string) => all.value?.courses.find((c) => c.slug === s)?.status
const toAdd = ref('')

const saving = ref(false)
const result = ref<{ ok: boolean; text: string; issues?: string[] } | null>(null)
async function save() {
  saving.value = true
  result.value = null
  const body = { slug: path.value.slug, title: path.value.title, summary: path.value.summary, description: path.value.description, courses: path.value.courses }
  try {
    if (isNew) {
      const r = await $fetch<{ slug: string }>('/api/admin/content/paths', { method: 'POST', body })
      await navigateTo(`/admin/contenido/rutas/${r.slug}?creada=1`)
      return
    }
    await $fetch(`/api/admin/content/paths/${slug}`, { method: 'PUT', body })
    result.value = { ok: true, text: 'Ruta guardada.' }
  } catch (e) {
    result.value = { ok: false, text: apiError(e).message, issues: (e as { data?: { data?: { issues?: string[] } } }).data?.data?.issues }
  } finally {
    saving.value = false
  }
}
async function togglePublish() {
  result.value = null
  try {
    await $fetch(`/api/admin/content/paths/${slug}/publish`, { method: 'PATCH', body: { published: !published.value } })
    published.value = !published.value
    result.value = { ok: true, text: published.value ? 'Ruta publicada.' : 'Ruta retirada.' }
  } catch (e) {
    result.value = { ok: false, text: apiError(e).message }
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 18px">
    <NuxtLink to="/admin/contenido?tab=paths" class="adm-muted">← Contenido</NuxtLink>
    <div class="adm-row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <h1>{{ isNew ? 'Nueva ruta' : path.title }}</h1>
        <p v-if="!isNew"><span class="adm-badge" :class="published ? 'ok' : 'warn'">{{ published ? 'Publicada' : 'Borrador' }}</span></p>
      </div>
      <div class="adm-row">
        <button v-if="!isNew" type="button" class="adm-btn adm-btn-ghost" @click="togglePublish">{{ published ? 'Retirar' : 'Publicar' }}</button>
        <button type="button" class="adm-btn" :disabled="saving" @click="save">{{ saving ? 'Guardando…' : isNew ? 'Crear ruta' : 'Guardar cambios' }}</button>
      </div>
    </div>
    <p v-if="route.query.creada" class="adm-alert ok">Ruta creada en borrador.</p>
    <div v-if="result" class="adm-alert" :class="result.ok ? 'ok' : 'error'" role="alert">
      {{ result.text }}
      <ul v-if="result.issues" style="margin-top: 6px; list-style: disc; padding-left: 20px"><li v-for="(i, k) in result.issues" :key="k">{{ i }}</li></ul>
    </div>
    <div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 18px; align-items: start" class="adm-editor-grid">
      <section class="adm-card adm-field" style="gap: 12px">
        <div class="adm-row">
          <div class="adm-field" style="flex: 2; min-width: 240px"><label for="p-title">Título</label><input id="p-title" v-model="path.title" class="adm-input" @input="isNew && (path.slug = slugify(path.title, 100))"></div>
          <div class="adm-field" style="flex: 1; min-width: 180px"><label for="p-slug">Identificador</label><input id="p-slug" v-model="path.slug" class="adm-input" :disabled="!isNew"></div>
        </div>
        <div class="adm-field"><label for="p-sum">Resumen (10–300 caracteres)</label><input id="p-sum" v-model="path.summary" class="adm-input" maxlength="300"></div>
        <div class="adm-field"><label for="p-desc">Descripción (Markdown)</label><textarea id="p-desc" v-model="path.description" rows="3" /></div>
        <h2>Cursos en orden</h2>
        <ol style="display: flex; flex-direction: column; gap: 6px">
          <li v-for="(c, i) in path.courses" :key="c" class="adm-row" style="align-items: center">
            <span style="flex: 1">{{ i + 1 }}. {{ titleOf(c) }} <span v-if="statusOf(c) !== 'published'" class="adm-badge warn">no publicado</span></span>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === 0" @click="moveItem(path.courses, i, -1)">↑</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" :disabled="i === path.courses.length - 1" @click="moveItem(path.courses, i, 1)">↓</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-ghost" @click="path.courses.splice(i, 1)">Quitar</button>
          </li>
        </ol>
        <div class="adm-row">
          <select v-model="toAdd" aria-label="Curso para agregar" style="flex: 1">
            <option value="">Elige un curso…</option>
            <option v-for="c in all?.courses.filter((x) => !path.courses.includes(x.slug))" :key="c.slug" :value="c.slug">{{ c.title }}</option>
          </select>
          <button type="button" class="adm-btn adm-btn-ghost" :disabled="!toAdd" @click="path.courses.push(toAdd); toAdd = ''">Agregar</button>
        </div>
      </section>
      <aside class="adm-field" style="gap: 18px">
        <section v-if="!isNew" class="adm-card adm-field"><h2>¿Quién la ve?</h2><AdminAudienceEditor kind="paths" :content-key="slug" /></section>
        <section v-else class="adm-card adm-muted">Después de crearla podrás publicarla y limitarla a ciertos colegios o grados.</section>
      </aside>
    </div>
  </div>
</template>
