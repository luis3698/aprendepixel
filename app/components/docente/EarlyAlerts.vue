<script setup lang="ts">
import { ALERTA_REGLAS, ETIQUETA_ALERTA, type TipoAlerta } from '#shared/utils/alerts'

/** Alertas tempranas del grupo: quién se está desconectando, para actuar a tiempo. */
const props = defineProps<{ groupId: string }>()
type Item = { studentId: string; alias: string; kind: TipoAlerta; message: string; createdAt: string }
const { data } = await useFetch<{ items: Item[] }>(`/api/teacher/groups/${props.groupId}/alertas`, { server: false, default: () => ({ items: [] }) })
const icono: Record<TipoAlerta, string> = { inactividad: '💤', racha: '🔥', desempeno: '📉' }
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
</script>

<template>
  <section class="pixel-frame flex flex-col gap-3 p-5" aria-labelledby="alertas-grupo">
    <div>
      <h2 id="alertas-grupo" class="font-bold">⚠️ Alertas tempranas</h2>
      <p class="mt-1 max-w-prose text-sm text-muted">
        Cada mañana revisamos quién lleva {{ ALERTA_REGLAS.diasInactividad }}+ días sin estudiar, quién perdió una racha o a quién le bajaron los aciertos. Te avisamos por notificación (máximo una vez por semana por cada situación).
      </p>
    </div>
    <p v-if="!data.items.length" class="text-sm text-muted">Sin alertas en las últimas dos semanas. ¡Tu grupo va bien!</p>
    <ul v-else class="flex flex-col gap-2">
      <li v-for="(a, i) in data.items" :key="i" class="flex flex-wrap items-center gap-2 rounded border-2 border-warning/50 px-3 py-2 text-sm">
        <span aria-hidden="true">{{ icono[a.kind] }}</span>
        <strong>{{ a.alias }}</strong>
        <span class="rounded bg-warning/15 px-1.5 text-xs">{{ ETIQUETA_ALERTA[a.kind] }}</span>
        <span class="text-muted">{{ a.message }}</span>
        <span class="ml-auto text-xs text-muted">{{ fmt(a.createdAt) }}</span>
      </li>
    </ul>
  </section>
</template>
