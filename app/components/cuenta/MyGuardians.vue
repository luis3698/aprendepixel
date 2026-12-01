<script setup lang="ts">
/** "Mis acudientes" en el perfil del estudiante: código permanente, acudientes vinculados y desvincular. */
type Guardian = { id: string; alias: string; linkedAt: string }
const { data: guardians, refresh } = await useFetch<Guardian[]>('/api/guardian/my-guardians', { default: () => [] })
const { data: current, refresh: refreshCode } = await useFetch<{ code: string | null }>('/api/guardian/codes', { default: () => ({ code: null }) })
const error = ref('')
const busy = ref(false)
const copied = ref(false)

async function generate() {
  if (current.value?.code && !confirm('Si cambias el código, el anterior deja de servir. Los acudientes que ya están vinculados no se desvinculan. ¿Cambiarlo?')) return
  error.value = ''
  busy.value = true
  try {
    await $fetch('/api/guardian/codes', { method: 'POST' })
    await refreshCode()
  } catch (e) {
    error.value = apiError(e).message
  } finally {
    busy.value = false
  }
}
async function copy() {
  if (!current.value?.code) return
  try {
    await navigator.clipboard.writeText(current.value.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* sin permiso para copiar: el código está a la vista */
  }
}
async function unlink(g: Guardian) {
  if (!confirm(`¿Desvincular a ${g.alias}? Dejará de ver tu progreso y tu código cambiará por uno nuevo (comparte el nuevo solo con quien quieras vincular).`)) return
  await $fetch(`/api/guardian/my-guardians/${g.id}`, { method: 'DELETE' })
  await Promise.all([refresh(), refreshCode()])
}
</script>

<template>
  <section class="pixel-frame flex flex-col gap-4 p-6" aria-labelledby="mis-acudientes">
    <h2 id="mis-acudientes" class="text-lg font-bold">Mis acudientes</h2>
    <p class="text-sm text-muted">
      Tu mamá, papá o acudiente puede acompañar tu progreso desde su propia cuenta. Entrégale tu código en persona.
      El código no vence y sirve para hasta 4 acudientes; si alguien que no conoces lo usa, cámbialo y desvincúlalo.
    </p>

    <div v-if="current?.code" class="flex flex-wrap items-center gap-4 rounded border-2 border-accent/60 p-4">
      <div>
        <p class="text-sm">Tu código para acudientes:</p>
        <p class="pixel-title text-lg tracking-widest text-accent">{{ current.code }}</p>
      </div>
      <button type="button" class="btn btn-secondary" @click="copy">{{ copied ? '✓ Copiado' : 'Copiar' }}</button>
    </div>
    <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
    <button type="button" class="btn self-start" :class="current?.code ? 'btn-secondary' : 'btn-primary'" :disabled="busy" @click="generate">
      {{ current?.code ? 'Cambiar mi código' : 'Crear mi código para acudientes' }}
    </button>

    <div class="flex flex-col gap-2">
      <h3 class="font-bold">Acudientes vinculados ({{ guardians.length }})</h3>
      <ul v-if="guardians.length" class="flex flex-col gap-2">
        <li v-for="g in guardians" :key="g.id" class="flex flex-wrap items-center justify-between gap-2 rounded border-2 border-border p-3">
          <span><strong>{{ g.alias }}</strong> <span class="text-sm text-muted">· vinculado el {{ new Date(g.linkedAt).toLocaleDateString('es-CO') }}</span></span>
          <button type="button" class="btn btn-secondary !min-h-9 text-sm" @click="unlink(g)">Desvincular</button>
        </li>
      </ul>
      <p v-else class="text-sm text-muted">Todavía no tienes acudientes vinculados.</p>
    </div>
  </section>
</template>
