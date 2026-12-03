<script setup lang="ts">
/** Subnavegación de la sección Cursos (mantiene la navegación principal en 4 opciones). */
const { user } = useAuth()
const links = computed(() => [
  { to: '/cursos', label: 'Catálogo', exact: true },
  { to: '/cursos/rutas', label: 'Rutas' },
  { to: '/cursos/mapa', label: 'Mapa de mundos' },
  ...(user.value ? [{ to: '/repaso', label: 'Repaso' }, { to: '/tarjetas', label: 'Tarjetas' }, { to: '/diagnostico', label: 'Diagnóstico' }] : []),
  { to: '/simulacros', label: 'Simulacros' },
])
</script>

<template>
  <nav aria-label="Secciones de cursos" class="-mt-2 overflow-x-auto">
    <ul class="flex gap-1 border-b-2 border-border">
      <li v-for="l in links" :key="l.to">
        <NuxtLink
          :to="l.to"
          class="-mb-0.5 inline-block whitespace-nowrap border-b-2 border-transparent px-3 py-2 text-sm font-bold text-muted hover:text-text"
          :exact-active-class="l.exact ? '!border-accent !text-accent' : undefined"
          :active-class="l.exact ? undefined : '!border-accent !text-accent'"
        >
          {{ l.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
