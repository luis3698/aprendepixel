<script setup lang="ts">
/** "Mis acudientes" en el perfil del estudiante: generar código, ver quién está vinculado y desvincular. */
type Guardian = { id: string; alias: string; linkedAt: string }
const { data: guardians, refresh } = await useFetch<Guardian[]>('/api/guardian/my-guardians', { default: () => [] })
const generated = ref<{ code: string; expiresAt: string } | null>(null)
const error = ref('')

async function generate() {
  error.value = ''
  try {
    generated.value = await $fetch('/api/guardian/codes', { method: 'POST' })
  } catch (e) {
    error.value = apiError(e).message
  }
}
async function unlink(g: Guardian) {
  if (!confirm(`¿Desvincular a ${g.alias}? Dejará de ver tu progreso.`)) return
  await $fetch(`/api/guardian/my-guardians/${g.id}`, { method: 'DELETE' })
  await refresh()
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })
</script>

<template>
  <section class="pixel-frame flex flex-col gap-4 p-6" aria-labelledby="mis-acudientes">
    <h2 id="mis-acudientes" class="text-lg font-bold">Mis acudientes</h2>
    <p class="text-sm text-muted">
      Tu mamá, papá o acudiente puede acompañar tu progreso desde su propia cuenta. Genera un código y entrégaselo
      en persona: sirve una sola vez y vence en 48 horas.
    </p>

    <ul v-if="guardians.length" class="flex flex-col gap-2">
      <li v-for="g in guardians" :key="g.id" class="flex flex-wrap items-center justify-between gap-2 rounded border-2 border-border p-3">
        <span><strong>{{ g.alias }}</strong> <span class="text-sm text-muted">· vinculado el {{ new Date(g.linkedAt).toLocaleDateString('es-CO') }}</span></span>
        <button type="button" class="text-xs underline text-muted hover:text-danger" @click="unlink(g)">Desvincular</button>
      </li>
    </ul>

    <div v-if="generated" class="flex flex-col items-start gap-2 rounded border-2 border-accent/60 p-4" aria-live="polite">
      <p class="text-sm">Código para tu acudiente:</p>
      <p class="pixel-title text-lg tracking-widest text-accent">{{ generated.code }}</p>
      <p class="text-xs text-muted">Vence el {{ fmt(generated.expiresAt) }}. No lo compartas con nadie más.</p>
    </div>
    <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
    <button type="button" class="btn btn-secondary self-start" @click="generate">{{ generated ? 'Generar otro código' : 'Generar código para mi acudiente' }}</button>
  </section>
</template>
