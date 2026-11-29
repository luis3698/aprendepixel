<template>
  <footer class="mt-16 border-t-2 border-border pb-20 md:pb-0">
    <div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        AprendePixel · Proyecto educativo gratuito. No es una entidad oficial ni está afiliado al ICFES o al MEN.
      </p>
      <nav aria-label="Enlaces de ayuda">
        <ul class="flex gap-4">
          <li><NuxtLink to="/ayuda" class="underline hover:text-text">Ayuda</NuxtLink></li>
          <li><NuxtLink to="/privacidad" class="underline hover:text-text">Privacidad</NuxtLink></li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
