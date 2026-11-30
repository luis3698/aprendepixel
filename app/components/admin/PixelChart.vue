<script setup lang="ts">
import { ArcElement, BarElement, CategoryScale, Chart, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip, type ChartOptions } from 'chart.js'
import { Bar, Doughnut, Line } from 'vue-chartjs'

/**
 * Gráfica con estética pixel art: fuente pixelada, esquinas cuadradas, líneas escalonadas y paleta retro.
 * Envuelve vue-chartjs; solo se dibuja en el navegador.
 */
Chart.register(ArcElement, BarElement, CategoryScale, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip)

const props = defineProps<{
  type: 'line' | 'bar' | 'doughnut'
  labels: string[]
  datasets: { label: string; data: number[]; color?: string }[]
  horizontal?: boolean
  stacked?: boolean
  height?: number
  /** Texto alternativo para lectores de pantalla (resumen de la gráfica). */
  summary: string
}>()


const PIXEL_FONT = '"Press Start 2P", ui-monospace, monospace'
const PALETTE = ['#4ade80', '#7dd3fc', '#fcd34d', '#f9a8d4', '#c4b5fd', '#fb923c', '#86efac', '#fda4af']
const INK = '#e8f3ec'
const GRID = '#2a4033'

const data = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((d, i) => {
    const color = d.color ?? PALETTE[i % PALETTE.length]!
    if (props.type === 'doughnut') {
      return { label: d.label, data: d.data, backgroundColor: props.labels.map((_, j) => PALETTE[j % PALETTE.length]), borderColor: '#0b120e', borderWidth: 3 }
    }
    return {
      label: d.label,
      data: d.data,
      backgroundColor: props.type === 'line' ? `${color}33` : color,
      borderColor: props.type === 'line' ? color : '#052e16',
      borderWidth: props.type === 'line' ? 3 : 2,
      borderRadius: 0,
      stepped: props.type === 'line' ? ('middle' as const) : undefined,
      pointStyle: 'rect' as const,
      pointRadius: props.type === 'line' ? 3 : 0,
      pointBackgroundColor: color,
      fill: props.type === 'line' && props.datasets.length === 1,
    }
  }),
}))

const options = computed(() => {
  const base = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 400 },
    plugins: {
      legend: { display: props.datasets.length > 1 || props.type === 'doughnut', labels: { color: INK, font: { family: PIXEL_FONT, size: 9 }, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'rect' } },
      tooltip: { titleFont: { family: PIXEL_FONT, size: 9 }, bodyFont: { family: PIXEL_FONT, size: 9 }, backgroundColor: '#052e16', borderColor: '#4ade80', borderWidth: 2, cornerRadius: 0, padding: 10 },
    },
  }
  if (props.type === 'doughnut') return { ...base, cutout: '55%' } as ChartOptions<'doughnut'>
  const axis = (grid: boolean) => ({
    stacked: props.stacked,
    ticks: { color: INK, font: { family: PIXEL_FONT, size: 8 }, precision: 0, maxRotation: 0, autoSkipPadding: 12 },
    grid: { color: grid ? GRID : 'transparent', lineWidth: 2 },
    border: { color: INK, width: 2 },
    beginAtZero: true,
  })
  return { ...base, indexAxis: props.horizontal ? ('y' as const) : ('x' as const), scales: { x: axis(!!props.horizontal), y: axis(!props.horizontal) } }
})
</script>

<template>
  <figure class="px-chart" :style="{ height: `${height ?? 260}px` }">
    <ClientOnly>
      <Line v-if="type === 'line'" :data="data as any" :options="options as any" aria-hidden="true" />
      <Bar v-else-if="type === 'bar'" :data="data as any" :options="options as any" aria-hidden="true" />
      <Doughnut v-else :data="data as any" :options="options as any" aria-hidden="true" />
    </ClientOnly>
    <figcaption class="sr-only">{{ summary }}</figcaption>
  </figure>
</template>

<style scoped>
.px-chart {
  position: relative;
  width: 100%;
  image-rendering: pixelated;
}
</style>
