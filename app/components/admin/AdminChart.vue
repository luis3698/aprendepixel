<script setup lang="ts">
import { ArcElement, BarElement, CategoryScale, Chart, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip, type ChartOptions } from 'chart.js'
import { Bar, Doughnut, Line } from 'vue-chartjs'

/**
 * Gráfica del sitio de administración, con diseño sobrio (fuente del sistema, líneas suaves y paleta neutra).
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

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
const PALETTE = ['#2563eb', '#16a34a', '#f59e0b', '#db2777', '#7c3aed', '#0891b2', '#ea580c', '#64748b']
const TEXT = '#4b5563'
const GRID = '#e5e7eb'

const data = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((d, i) => {
    const color = d.color ?? PALETTE[i % PALETTE.length]!
    if (props.type === 'doughnut') {
      return { label: d.label, data: d.data, backgroundColor: props.labels.map((_, j) => PALETTE[j % PALETTE.length]), borderColor: '#fff', borderWidth: 2 }
    }
    return {
      label: d.label,
      data: d.data,
      backgroundColor: props.type === 'line' ? `${color}1f` : color,
      borderColor: color,
      borderWidth: props.type === 'line' ? 2 : 0,
      borderRadius: props.type === 'bar' ? 4 : 0,
      maxBarThickness: 36,
      cubicInterpolationMode: 'monotone' as const,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointBackgroundColor: color,
      fill: props.type === 'line' && props.datasets.length === 1,
    }
  }),
}))

const options = computed(() => {
  const base = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    plugins: {
      legend: { display: props.datasets.length > 1 || props.type === 'doughnut', position: 'bottom' as const, labels: { color: TEXT, font: { family: FONT, size: 12 }, boxWidth: 10, boxHeight: 10, usePointStyle: true } },
      tooltip: { titleFont: { family: FONT, size: 12 }, bodyFont: { family: FONT, size: 12 }, backgroundColor: '#111827', cornerRadius: 6, padding: 10 },
    },
  }
  if (props.type === 'doughnut') return { ...base, cutout: '62%' } as ChartOptions<'doughnut'>
  const axis = (grid: boolean) => ({
    stacked: props.stacked,
    ticks: { color: TEXT, font: { family: FONT, size: 11 }, precision: 0, maxRotation: 0, autoSkipPadding: 12 },
    grid: { color: grid ? GRID : 'transparent' },
    border: { display: false },
    beginAtZero: true,
  })
  return { ...base, indexAxis: props.horizontal ? ('y' as const) : ('x' as const), scales: { x: axis(!!props.horizontal), y: axis(!props.horizontal) } }
})
</script>

<template>
  <figure class="adm-chart" :style="{ height: `${height ?? 260}px` }">
    <ClientOnly>
      <Line v-if="type === 'line'" :data="data as any" :options="options as any" aria-hidden="true" />
      <Bar v-else-if="type === 'bar'" :data="data as any" :options="options as any" aria-hidden="true" />
      <Doughnut v-else :data="data as any" :options="options as any" aria-hidden="true" />
    </ClientOnly>
    <figcaption class="sr-only">{{ summary }}</figcaption>
  </figure>
</template>

<style scoped>
.adm-chart {
  position: relative;
  width: 100%;
  margin: 0;
}
</style>
