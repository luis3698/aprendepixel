<script setup lang="ts">
import { ETIQUETA_DOMINIO, type NivelDominio } from '#shared/utils/mastery'

/**
 * Mapa de calor del grupo: estudiantes × competencias, coloreado por dominio.
 * Cada celda dice el porcentaje en texto (no solo color) para que sea accesible.
 */
const props = defineProps<{ groupId: string }>()

type Celda = { pct: number | null; nivel: NivelDominio; total: number }
type Datos = {
  competencias: { code: string; name: string; area: string; areaName: string }[]
  estudiantes: { id: string; alias: string; celdas: Record<string, Celda>; masDebil: string | null }[]
  grupo: Record<string, Celda>
}
const { data, error, refresh, status } = await useFetch<Datos>(`/api/teacher/groups/${props.groupId}/competencias`, { server: false })
defineExpose({ refresh })

const areas = computed(() => {
  const out: { area: string; name: string; codes: string[] }[] = []
  for (const c of data.value?.competencias ?? []) {
    const last = out.at(-1)
    if (last?.area === c.area) last.codes.push(c.code)
    else out.push({ area: c.area, name: c.areaName, codes: [c.code] })
  }
  return out
})
const nombre = (code: string) => data.value?.competencias.find((c) => c.code === code)?.name ?? code
const COLOR: Record<NivelDominio, string> = {
  'sin-datos': 'text-muted',
  bajo: 'bg-danger/25 font-bold',
  medio: 'bg-warning/30',
  alto: 'bg-accent/30',
}
</script>

<template>
  <section class="pixel-frame p-5" aria-labelledby="mapa-calor">
    <h2 id="mapa-calor" class="font-bold">Mapa de calor por competencia</h2>
    <p class="mt-1 text-sm text-muted">
      Porcentaje de aciertos de cada estudiante en cada competencia (prácticas, retos, evaluaciones, simulacros y práctica adaptativa). Con menos de 4 respuestas no se muestra.
    </p>

    <UiAlert v-if="error" tone="error" class="mt-3">No pudimos cargar el mapa de calor. <button class="underline" @click="() => refresh()">Reintentar</button></UiAlert>
    <p v-else-if="status === 'pending'" class="mt-3 text-sm text-muted">Calculando…</p>
    <p v-else-if="!data?.estudiantes.length" class="mt-3 text-sm text-muted">Cuando haya estudiantes en el grupo, aquí verás su dominio por competencia.</p>
    <div v-else class="mt-3 overflow-x-auto">
      <table class="min-w-[720px] border-separate border-spacing-0.5 text-xs">
        <caption class="sr-only">Dominio por competencia de cada estudiante del grupo</caption>
        <thead>
          <tr>
            <th scope="col" rowspan="2" class="sticky left-0 bg-surface py-1 pr-3 text-left font-normal text-muted">Estudiante</th>
            <th v-for="a in areas" :key="a.area" scope="colgroup" :colspan="a.codes.length" class="border-b-2 border-border py-1 font-bold">{{ a.name }}</th>
          </tr>
          <tr>
            <th v-for="code in areas.flatMap((a) => a.codes)" :key="code" scope="col" class="px-1 py-1 font-normal text-muted" :title="nombre(code)">
              <abbr :title="nombre(code)" class="no-underline">{{ code }}</abbr>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in data.estudiantes" :key="e.id">
            <th scope="row" class="sticky left-0 bg-surface py-1 pr-3 text-left font-bold">{{ e.alias }}</th>
            <td
              v-for="code in areas.flatMap((a) => a.codes)"
              :key="code"
              class="min-w-12 rounded-sm px-1 py-1 text-center"
              :class="[COLOR[e.celdas[code]?.nivel ?? 'sin-datos'], e.masDebil === code ? 'outline outline-2 outline-danger' : '']"
              :title="`${nombre(code)}: ${ETIQUETA_DOMINIO[e.celdas[code]?.nivel ?? 'sin-datos']} (${e.celdas[code]?.total ?? 0} respuestas)`"
            >
              {{ e.celdas[code]?.pct === null || e.celdas[code] === undefined ? '·' : `${e.celdas[code]!.pct}%` }}
              <span class="sr-only">{{ ETIQUETA_DOMINIO[e.celdas[code]?.nivel ?? 'sin-datos'] }}{{ e.masDebil === code ? ', su competencia más débil' : '' }}</span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" class="sticky left-0 bg-surface py-1 pr-3 text-left">Grupo</th>
            <td v-for="code in areas.flatMap((a) => a.codes)" :key="code" class="rounded-sm px-1 py-1 text-center font-bold" :class="COLOR[data.grupo[code]?.nivel ?? 'sin-datos']">
              {{ data.grupo[code]?.pct === null || !data.grupo[code] ? '·' : `${data.grupo[code]!.pct}%` }}
            </td>
          </tr>
        </tfoot>
      </table>
      <p class="mt-3 flex flex-wrap gap-3 text-xs text-muted">
        <span><span class="mr-1 inline-block size-3 rounded-sm bg-danger/25 align-middle" />Por reforzar (&lt; 50 %)</span>
        <span><span class="mr-1 inline-block size-3 rounded-sm bg-warning/30 align-middle" />En progreso (50–74 %)</span>
        <span><span class="mr-1 inline-block size-3 rounded-sm bg-accent/30 align-middle" />Dominado (≥ 75 %)</span>
        <span><span class="mr-1 inline-block size-3 rounded-sm outline outline-2 outline-danger align-middle" />Competencia más débil del estudiante</span>
        <span>· = sin datos suficientes</span>
      </p>
    </div>
  </section>
</template>
