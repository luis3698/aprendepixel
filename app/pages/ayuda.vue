<script setup lang="ts">
import { STREAK_RULES } from '#shared/utils/gamification'

useSeoMeta({ title: 'Ayuda' })

const faqs = [
  {
    q: '¿AprendePixel cuesta dinero?',
    a: 'No. Durante esta etapa todos los cursos son gratuitos y nunca te pediremos datos de pago.',
  },
  {
    q: '¿Esto es una prueba oficial del ICFES?',
    a: 'No. Practicamos competencias relacionadas con Saber 11, pero nuestros puntajes son internos y no predicen ni reemplazan resultados oficiales.',
  },
  {
    q: '¿Cómo funciona la racha?',
    a: `${STREAK_RULES.qualifying} ${STREAK_RULES.freezeEarn} ${STREAK_RULES.freezeUse}`,
  },
  {
    q: '¿Quién puede ver mi puntaje?',
    a: 'Nadie, salvo que tú lo actives. En los puntajes destacados solo aparece tu alias; nunca tu correo, nombre real ni foto.',
  },
  {
    q: '¿Qué hago si no encuentro mi colegio?',
    a: 'Elige "No encuentro mi colegio". Puedes seguir estudiando normalmente y revisaremos la solicitud.',
  },
]
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <h1 class="pixel-title text-lg">Ayuda</h1>
    <div class="flex flex-col gap-3">
      <details v-for="f in faqs" :key="f.q" class="pixel-frame group p-4">
        <summary class="cursor-pointer font-bold marker:text-accent">{{ f.q }}</summary>
        <p class="mt-3 text-muted">{{ f.a }}</p>
      </details>
    </div>
  </div>
</template>
