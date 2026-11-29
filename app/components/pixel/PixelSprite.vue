<script setup lang="ts">
/**
 * Dibuja un sprite pixel art a partir de un mapa de texto.
 * Cada carácter del mapa es una clave de la paleta; "." es transparente.
 */
const props = withDefaults(
  defineProps<{
    map: string[]
    palette: Record<string, string>
    size?: number
    label?: string
  }>(),
  { size: 64, label: undefined },
)

const width = computed(() => Math.max(...props.map.map((row) => row.length)))
const height = computed(() => props.map.length)

const pixels = computed(() => {
  const out: { x: number; y: number; fill: string }[] = []
  props.map.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      const fill = props.palette[ch]
      if (ch !== '.' && fill) out.push({ x, y, fill })
    })
  })
  return out
})
</script>

<template>
  <svg
    :viewBox="`0 0 ${width} ${height}`"
    :width="size"
    :height="(size * height) / width"
    shape-rendering="crispEdges"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <rect v-for="(p, i) in pixels" :key="i" :x="p.x" :y="p.y" width="1" height="1" :fill="p.fill" />
  </svg>
</template>
