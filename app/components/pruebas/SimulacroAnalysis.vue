<script setup lang="ts">
import { duracionCorta, type AnalisisSimulacro } from '#shared/utils/test-analysis'

/** Análisis del simulacro: comparación con el intento anterior, tiempo, dudas y qué repasar. */
defineProps<{ analisis: AnalisisSimulacro }>()
const signo = (d: number) => (d > 0 ? `+${d}` : `${d}`)
</script>

<template>
  <section class="pixel-frame flex flex-col gap-5 p-5" aria-labelledby="analisis-res">
    <h2 id="analisis-res" class="font-bold">🔎 Análisis de tu simulacro</h2>

    <!-- Comparación -->
    <div v-if="analisis.comparacion">
      <h3 class="text-sm font-bold">Frente a tu intento anterior</h3>
      <p class="mt-1 text-sm">
        Pasaste de <strong>{{ analisis.comparacion.pctAntes }}%</strong> a <strong>{{ analisis.comparacion.pctAhora }}%</strong>
        <span :class="analisis.comparacion.delta > 0 ? 'text-accent' : analisis.comparacion.delta < 0 ? 'text-danger' : 'text-muted'">({{ signo(analisis.comparacion.delta) }} puntos)</span>.
      </p>
      <ul v-if="analisis.comparacion.competencias.length" class="mt-2 grid gap-1 text-sm sm:grid-cols-2">
        <li v-for="c in analisis.comparacion.competencias" :key="c.code" class="flex justify-between gap-2 rounded border border-border px-2 py-1">
          <span class="truncate" :title="c.name">{{ c.name }}</span>
          <span class="shrink-0 font-bold" :class="c.delta > 0 ? 'text-accent' : c.delta < 0 ? 'text-danger' : 'text-muted'">{{ c.antes }}% → {{ c.ahora }}%</span>
        </li>
      </ul>
    </div>
    <p v-else class="text-sm text-muted">Cuando vuelvas a presentar este simulacro, aquí verás cuánto mejoraste en cada competencia.</p>

    <!-- Tiempo -->
    <div v-if="analisis.promedioMs !== null">
      <h3 class="text-sm font-bold">Tu tiempo</h3>
      <p class="mt-1 text-sm">
        Promedio aproximado por pregunta: <strong>{{ duracionCorta(analisis.promedioMs) }}</strong>. En el examen real tienes cerca de 2 minutos por pregunta.
      </p>
      <p v-if="analisis.lentas.length" class="mt-2 text-sm text-muted">Las que más tiempo te tomaron:</p>
      <ul v-if="analisis.lentas.length" class="mt-1 flex flex-wrap gap-2 text-sm">
        <li v-for="l in analisis.lentas" :key="l.n" class="rounded border-2 px-2 py-1" :class="l.correct ? 'border-accent/60' : 'border-warning/60'">
          Pregunta {{ l.n }} · {{ duracionCorta(l.ms) }} · {{ l.correct ? '✓' : '✗' }}
        </li>
      </ul>
    </div>

    <!-- Dudas -->
    <div>
      <h3 class="text-sm font-bold">Preguntas en las que dudaste</h3>
      <p v-if="!analisis.dudas.length" class="mt-1 text-sm text-muted">No cambiaste tus respuestas: ¡respondiste con seguridad!</p>
      <template v-else>
        <p class="mt-1 text-sm">
          Cambiaste la respuesta en <strong>{{ analisis.dudas.length }}</strong> pregunta(s) y acertaste {{ analisis.dudasAcertadas }}.
          {{ analisis.dudasAcertadas < analisis.dudas.length / 2 ? 'Cuando dudes, vuelve al texto antes de cambiar.' : 'Revisar te funcionó.' }}
        </p>
        <p class="mt-1 text-sm text-muted">Preguntas: {{ analisis.dudas.map((d) => `${d.n}${d.correct ? ' ✓' : ' ✗'}`).join(', ') }}</p>
      </template>
      <p v-if="analisis.sinResponder" class="mt-1 text-sm text-warning">Dejaste {{ analisis.sinResponder }} sin responder: en el examen no se descuenta por error, así que conviene responder todas.</p>
    </div>

    <!-- Qué repasar -->
    <div v-if="analisis.repasar.length">
      <h3 class="text-sm font-bold">Qué repasar primero</h3>
      <ol class="mt-2 flex flex-col gap-1 text-sm">
        <li v-for="(r, i) in analisis.repasar" :key="r.code"><span class="pixel-title text-xs text-accent">{{ i + 1 }}</span> {{ r.name }} — {{ r.errores }} error(es)</li>
      </ol>
      <p class="mt-2 text-sm text-muted">Las preguntas que fallaste ya están en tu <NuxtLink to="/repaso" class="underline">repaso</NuxtLink>, y la <NuxtLink to="/practica" class="underline">práctica adaptativa</NuxtLink> te ayuda a reforzar estas competencias.</p>
    </div>
  </section>
</template>
