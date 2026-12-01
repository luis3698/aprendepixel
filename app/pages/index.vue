<script setup lang="ts">
useSeoMeta({
  title: 'Aprende jugando',
  description:
    'Cursos gratuitos con estilo retro para estudiantes de primaria y secundaria en Colombia: lectura, matemáticas, sociales, ciencias e inglés.',
})

const benefits = [
  { icon: 'book', title: 'Lecciones cortas', text: 'Explicaciones paso a paso y práctica inmediata, por grado.' },
  { icon: 'star', title: 'Aprende de tus errores', text: 'Cada respuesta trae una explicación; equivocarse es parte del juego.' },
  { icon: 'flame', title: 'Rachas y retos', text: 'Estudia un poco cada día y desbloquea insignias y accesorios.' },
  { icon: 'trophy', title: 'Puntajes destacados', text: 'Participa con un alias, solo si tú quieres. Tu privacidad va primero.' },
] as const

const bands = ['1.º a 3.º', '4.º a 5.º', '6.º a 8.º', '9.º a 11.º']
</script>

<template>
  <div class="flex flex-col gap-16">
    <!-- Hero -->
    <section class="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]" aria-labelledby="hero-title">
      <div class="flex flex-col gap-6">
        <p class="pixel-title text-xs text-accent">Gratis · Primaria y secundaria</p>
        <h1 id="hero-title" class="text-4xl font-bold leading-tight sm:text-5xl">
          Sube de nivel en lo que aprendes en el colegio.
        </h1>
        <p class="max-w-prose text-lg text-muted">
          Cursos cortos y prácticas con estilo de videojuego retro para fortalecer lectura, matemáticas,
          sociales, ciencias e inglés: las áreas que evalúa Saber 11, adaptadas a tu grado.
        </p>
        <div class="flex flex-wrap gap-4">
          <NuxtLink to="/acceso" class="btn btn-primary">Crear cuenta gratis</NuxtLink>
          <NuxtLink to="/cursos" class="btn btn-secondary">Explorar cursos</NuxtLink>
        </div>
      </div>
      <div class="pixel-frame flex flex-col items-center gap-4 p-8">
        <ClientOnly>
          <PixelPixiLive :size="176" />
          <template #fallback><PixelPixiMascot :size="176" mood="happy" /></template>
        </ClientOnly>
        <p class="text-center text-muted">¡Hola! Soy <strong class="text-text">Pixi</strong>. Te acompaño en cada lección.</p>
      </div>
    </section>

    <!-- Áreas / mundos -->
    <section aria-labelledby="areas-title" class="flex flex-col gap-6">
      <div>
        <h2 id="areas-title" class="pixel-title text-base sm:text-lg">5 mundos para explorar</h2>
        <p class="mt-2 text-muted">Cada área es un mundo con cursos para {{ bands.join(', ') }} grado.</p>
      </div>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <li v-for="area in AREAS" :key="area.code" class="pixel-frame flex flex-col gap-2 p-4" :style="{ borderTopColor: area.color, borderTopWidth: '6px' }">
          <p class="text-xs font-bold uppercase tracking-wide" :style="{ color: area.color }">{{ area.world }}</p>
          <h3 class="text-lg font-bold">{{ area.nameTeen }}</h3>
          <p class="text-sm text-muted">{{ area.blurb }}</p>
        </li>
      </ul>
    </section>

    <!-- Beneficios -->
    <section aria-labelledby="beneficios-title" class="flex flex-col gap-6">
      <h2 id="beneficios-title" class="pixel-title text-base sm:text-lg">¿Cómo funciona?</h2>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="b in benefits" :key="b.title" class="pixel-frame flex flex-col gap-3 p-5">
          <span class="text-accent"><AppIcon :name="b.icon" /></span>
          <h3 class="font-bold">{{ b.title }}</h3>
          <p class="text-sm text-muted">{{ b.text }}</p>
        </li>
      </ul>
    </section>

    <!-- Aviso de honestidad -->
    <section class="pixel-frame p-6" aria-labelledby="aviso-title">
      <h2 id="aviso-title" class="font-bold">Importante</h2>
      <p class="mt-2 text-sm text-muted">
        AprendePixel ayuda a practicar de forma gradual las competencias relacionadas con Saber 11. No es una
        prueba oficial, no entrega puntajes del ICFES ni garantiza resultados. Los cursos son gratuitos durante
        esta etapa y no te pediremos pagos ni tarjetas.
      </p>
    </section>
  </div>
</template>
