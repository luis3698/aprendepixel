<script setup lang="ts">
/** Plantillas de certificado: lista, crear, duplicar y borrar. El diseño se edita en /admin/certificados/:id. */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Certificados · Administración', robots: 'noindex' })

type Template = { id: string; name: string; updated_at: string; courses: number; design: CertDesign }
const { data, refresh } = await useFetch<{ templates: Template[] }>('/api/admin/certificates/templates')
const newName = ref('')
const busy = ref(false)
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)

async function create(name: string, design?: CertDesign) {
  msg.value = null
  busy.value = true
  try {
    const r = await $fetch<{ id: string }>('/api/admin/certificates/templates', { method: 'POST', body: { name, design } })
    await navigateTo(`/admin/certificados/${r.id}`)
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}

async function remove(t: Template) {
  const extra = t.courses ? ` ${t.courses} curso(s) volverán al diseño por defecto.` : ''
  if (!confirm(`¿Borrar la plantilla «${t.name}»?${extra}`)) return
  try {
    await $fetch(`/api/admin/certificates/templates/${t.id}`, { method: 'DELETE' })
    msg.value = { tone: 'ok', text: `Plantilla «${t.name}» borrada.` }
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Certificados</h1>
      <p class="adm-muted">Diseña certificados con textos, firmas, logos y formas, y asígnalos a los cursos. Los cursos sin plantilla usan el diseño por defecto de AprendePixel.</p>
    </div>

    <form class="adm-card adm-row" style="align-items: flex-end" @submit.prevent="create(newName.trim())">
      <div class="adm-field" style="flex: 1; min-width: 220px">
        <label for="c-name">Nombre de la nueva plantilla</label>
        <input id="c-name" v-model="newName" maxlength="120" placeholder="Ej.: Certificado Colegio San José" required minlength="3">
      </div>
      <button class="adm-btn" :disabled="busy || newName.trim().length < 3">Crear y diseñar</button>
    </form>
    <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>

    <section v-if="data?.templates.length" class="cert-grid">
      <article v-for="t in data.templates" :key="t.id" class="adm-card cert-card">
        <NuxtLink :to="`/admin/certificados/${t.id}`" class="cert-thumb" :aria-label="`Editar ${t.name}`">
          <CertificateCanvas :design="t.design" :data="SAMPLE_CERT_DATA" />
        </NuxtLink>
        <div>
          <h2 style="font-size: 1rem; margin: 0">{{ t.name }}</h2>
          <p class="adm-muted" style="margin: 2px 0 0">
            {{ t.courses ? `Usada en ${t.courses} curso(s)` : 'Sin cursos asignados' }} · {{ fmt(t.updated_at) }}
          </p>
        </div>
        <div class="adm-row">
          <NuxtLink :to="`/admin/certificados/${t.id}`" class="adm-btn adm-btn-sm">Editar</NuxtLink>
          <button type="button" class="adm-btn adm-btn-ghost adm-btn-sm" :disabled="busy" @click="create(`Copia de ${t.name}`.slice(0, 120), t.design)">Duplicar</button>
          <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" @click="remove(t)">Borrar</button>
        </div>
      </article>
    </section>
    <p v-else class="adm-card adm-muted">Aún no hay plantillas. Crea la primera con el formulario de arriba.</p>
  </div>
</template>

<style scoped>
.cert-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}
.cert-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.cert-thumb {
  display: block;
  border: 1px solid #e1e4e8;
  border-radius: 6px;
  overflow: hidden;
  pointer-events: auto;
}
.cert-thumb :deep(.cc-page) {
  pointer-events: none;
}
</style>
