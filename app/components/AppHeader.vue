<script setup lang="ts">
const { user, homeFor } = useAuth()
const links = [
  { to: '/', label: 'Inicio', icon: 'home' },
  { to: '/cursos', label: 'Cursos', icon: 'book' },
  { to: '/puntajes', label: 'Puntajes', icon: 'trophy' },
  { to: '/perfil', label: 'Perfil', icon: 'user' },
] as const
</script>

<template>
  <!-- Barra superior (todas las pantallas) -->
  <header class="sticky top-0 z-40 border-b-2 border-border bg-bg/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
      <AppLogo />
      <nav aria-label="Navegación principal" class="hidden md:block">
        <ul class="flex items-center gap-1">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="rounded px-3 py-2 font-bold text-muted hover:text-text"
              active-class="!text-accent"
              :exact-active-class="link.to === '/' ? '!text-accent' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="flex items-center gap-3">
        <ClientOnly><AccessibilityMenu /></ClientOnly>
        <NuxtLink v-if="user" :to="homeFor(user)" class="flex items-center gap-2 font-bold" :aria-label="`Tu cuenta: ${user.profile?.alias}`">
          <PixelAvatar :code="user.profile?.avatarCode" :size="28" />
          <span class="hidden max-w-32 truncate sm:inline">{{ user.profile?.alias }}</span>
        </NuxtLink>
        <NuxtLink v-else to="/acceso" class="btn btn-primary !min-h-10 !py-2 text-sm">Ingresar</NuxtLink>
      </div>
    </div>
  </header>

  <!-- Barra inferior en móvil: acceso claro a las 4 secciones -->
  <nav
    aria-label="Navegación principal móvil"
    class="fixed inset-x-0 bottom-0 z-40 border-t-2 border-border bg-surface md:hidden"
  >
    <ul class="grid grid-cols-4">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-bold text-muted"
          :active-class="link.to === '/' ? undefined : '!text-accent'"
          :exact-active-class="link.to === '/' ? '!text-accent' : undefined"
        >
          <AppIcon :name="link.icon" />
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
