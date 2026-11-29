<script setup lang="ts">
useSeoMeta({ title: 'Privacidad' })
</script>

<template>
  <article class="mx-auto flex max-w-3xl flex-col gap-4">
    <h1 class="pixel-title text-lg">Privacidad</h1>
    <p class="badge-demo self-start">Borrador · requiere revisión legal antes de operar públicamente</p>

    <h2 class="mt-4 text-xl font-bold">Qué datos pedimos</h2>
    <ul class="list-disc pl-6 text-muted">
      <li>Correo electrónico (para tu cuenta y recuperar acceso).</li>
      <li>Alias o nombre visible, avatar pixel, nivel y grado.</li>
      <li>Departamento, municipio y colegio (opcional), para recomendarte contenido y filtros de puntajes.</li>
    </ul>
    <p class="text-muted">
      No pedimos número de documento, dirección, teléfono ni fecha de nacimiento completa. No subimos fotos:
      usamos avatares pixel art.
    </p>

    <h2 class="mt-4 text-xl font-bold">Cómo protegemos tu información</h2>
    <ul class="list-disc pl-6 text-muted">
      <li>Las contraseñas se guardan cifradas con un algoritmo seguro; nadie puede leerlas.</li>
      <li>Tu perfil en puntajes es privado por defecto y solo muestra tu alias si decides participar.</li>
      <li>No usamos publicidad ni analítica invasiva.</li>
      <li>Puedes pedir la corrección o eliminación de tu cuenta y tus datos.</li>
    </ul>

    <h2 class="mt-4 text-xl font-bold">Menores de edad</h2>
    <p class="text-muted">
      AprendePixel está pensado para niños, niñas y adolescentes. Antes de su lanzamiento público se
      implementará el consentimiento de acudientes conforme a la Ley 1581 de 2012 y demás normas aplicables
      en Colombia.
    </p>
  </article>
</template>
