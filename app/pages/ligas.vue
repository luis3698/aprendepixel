<script setup lang="ts">
import { LIGAS, tiempoRestante, TAMANO_GRUPO } from '#shared/utils/leagues'

definePageMeta({ middleware: ['auth', 'role'], role: 'student' })
useSeoMeta({ title: 'Ligas semanales' })

type Tabla = {
  liga: { tier: number; nombre: string; icono: string }
  semana: { desde: string; terminaEn: string }
  zonas: { suben: number; bajan: number }
  entradas: { puesto: number; alias: string; avatar: string | null; puntos: number; yo: boolean; zona: 'sube' | 'baja' | null }[]
  anterior: { liga: string; resultado: 'sube' | 'queda' | 'baja'; puesto: number; puntos: number } | null
}
const { data, error } = await useFetch<Tabla>('/api/leagues/me')

// Cuenta regresiva (se actualiza cada minuto).
const ahora = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => (timer = setInterval(() => (ahora.value = Date.now()), 60_000)))
onBeforeUnmount(() => clearInterval(timer))
const restante = computed(() => (data.value ? tiempoRestante(new Date(data.value.semana.terminaEn).getTime() - ahora.value) : ''))
const yo = computed(() => data.value?.entradas.find((e) => e.yo))
const textoAnterior = computed(() => {
  const a = data.value?.anterior
  if (!a) return null
  return a.resultado === 'sube' ? `¡La semana pasada subiste! Quedaste de ${a.puesto}.º en la Liga ${a.liga} con ${a.puntos} puntos.`
    : a.resultado === 'baja' ? `La semana pasada bajaste desde la Liga ${a.liga} (puesto ${a.puesto}). ¡Esta semana puedes recuperarla!`
    : `La semana pasada te mantuviste en la Liga ${a.liga} (puesto ${a.puesto}, ${a.puntos} puntos).`
})
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <header class="flex flex-col gap-2">
      <p class="pixel-title text-xs text-accent">Ligas semanales</p>
      <h1 class="text-3xl font-bold">Compite cada semana</h1>
      <p class="max-w-prose text-muted">
        Cada lunes empiezas en un grupo de hasta {{ TAMANO_GRUPO }} estudiantes de tu liga. Suma puntos estudiando: los primeros suben de liga y los últimos bajan.
        Solo se muestra el alias de quien eligió aparecer en los puntajes públicos.
      </p>
    </header>

    <UiAlert v-if="error" tone="error">{{ apiError(error).message }}</UiAlert>

    <template v-if="data">
      <section class="pixel-frame flex flex-wrap items-center gap-4 p-5" aria-label="Tu liga">
        <span class="text-5xl" aria-hidden="true">{{ data.liga.icono }}</span>
        <div class="flex-1">
          <h2 class="pixel-title text-sm">Liga {{ data.liga.nombre }}</h2>
          <p class="text-sm text-muted">
            <template v-if="yo">Vas de <strong class="text-text">{{ yo.puesto }}.º</strong> de {{ data.entradas.length }} con <strong class="text-text">{{ yo.puntos }}</strong> puntos. </template>
            La semana termina en <strong class="text-text">{{ restante }}</strong>.
          </p>
        </div>
        <ol class="flex gap-1" aria-label="Ligas">
          <li v-for="l in LIGAS" :key="l.tier" :title="l.nombre" class="text-xl" :class="l.tier === data.liga.tier ? '' : 'opacity-30'">{{ l.icono }}</li>
        </ol>
      </section>

      <UiAlert v-if="textoAnterior" :tone="data.anterior?.resultado === 'baja' ? 'info' : 'success'">{{ textoAnterior }}</UiAlert>

      <section class="pixel-frame p-5" aria-labelledby="tabla-liga">
        <h2 id="tabla-liga" class="font-bold">Tu grupo</h2>
        <p class="mt-1 text-sm text-muted">
          <span v-if="data.zonas.suben">🟩 Los {{ data.zonas.suben }} primeros suben (con al menos un punto).</span>
          <span v-if="data.zonas.bajan"> 🟥 Los {{ data.zonas.bajan }} últimos bajan.</span>
          <span v-if="data.liga.tier > 0"> Si no sumas puntos en la semana, bajas.</span>
        </p>
        <ol class="mt-3 flex flex-col gap-1">
          <li
            v-for="e in data.entradas"
            :key="e.puesto"
            class="flex items-center gap-3 rounded border-2 px-3 py-2"
            :class="[e.yo ? 'border-accent bg-accent/10' : 'border-border', e.zona === 'sube' ? 'border-l-8 !border-l-accent' : e.zona === 'baja' ? 'border-l-8 !border-l-danger' : '']"
          >
            <span class="w-8 text-right font-bold">{{ e.puesto }}</span>
            <PixelAvatar v-if="e.avatar" :code="e.avatar" :size="28" />
            <span v-else class="inline-block h-7 w-7 rounded bg-border" aria-hidden="true" />
            <span class="flex-1 truncate" :class="e.yo && 'font-bold'">{{ e.alias }}<template v-if="e.yo"> (tú)</template></span>
            <span class="font-bold">{{ e.puntos }} <span class="text-xs font-normal text-muted">pts</span></span>
          </li>
        </ol>
        <p v-if="data.entradas.length === 1" class="mt-3 text-sm text-muted">Por ahora estás solo en tu grupo: se irán sumando estudiantes a medida que ganen puntos esta semana.</p>
      </section>

      <p class="text-sm text-muted">
        ¿Cómo ganar puntos? Completa lecciones, responde bien en la práctica, cumple los retos diarios y semanales.
        Mira las reglas en <NuxtLink to="/puntajes" class="underline">Puntajes</NuxtLink>.
      </p>
    </template>
  </div>
</template>
