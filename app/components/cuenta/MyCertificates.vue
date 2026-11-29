<script setup lang="ts">
/** Lista de certificados de los cursos completados. */
type Cert = { code: string; slug: string; title: string; completedAt: string }
const { data } = await useFetch<{ certificates: Cert[] }>('/api/me/certificates')
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { dateStyle: 'medium', timeZone: 'America/Bogota' })
</script>

<template>
  <section id="certificados" class="pixel-frame flex flex-col gap-4 p-6" aria-labelledby="certificados-title">
    <h2 id="certificados-title" class="text-lg font-bold">Mis certificados</h2>
    <p v-if="!data?.certificates.length" class="text-sm text-muted">Cuando completes un curso, aquí aparecerá tu certificado para descargarlo en PDF.</p>
    <ul v-else class="flex flex-col gap-2">
      <li v-for="c in data.certificates" :key="c.code" class="flex flex-wrap items-center justify-between gap-3 rounded border-2 border-border p-3">
        <span>
          <strong>{{ c.title }}</strong>
          <span class="block text-xs text-muted">Completado el {{ fmt(c.completedAt) }} · {{ c.code }}</span>
        </span>
        <NuxtLink :to="`/certificado/${c.code}`" class="btn btn-secondary">Ver certificado</NuxtLink>
      </li>
    </ul>
  </section>
</template>
