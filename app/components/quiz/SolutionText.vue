<script setup lang="ts">
import type { PublicQuestion, Solution } from '~/types/learning'

/** Muestra la respuesta correcta en texto (después de responder). */
const props = defineProps<{ question: PublicQuestion; solution: Solution }>()
const label = (k: string) => props.question.options?.find((o) => o.key === k)?.labelHtml ?? k

const html = computed(() => {
  const s = props.solution
  if (s.options) return s.options.map(label).join(' · ')
  if (s.order) return s.order.map((k, i) => `${i + 1}. ${label(k)}`).join(' → ')
  if (s.pairs) return Object.entries(s.pairs).map(([k, v]) => `${label(k)} → ${v}`).join(' · ')
  if (s.value !== undefined) {
    const w = props.question.widget
    if (w?.kind === 'fraction') return `sombrear ${s.value} de ${w.parts} partes`
    if (w?.kind === 'number_line') return numberLabel(s.value, w.step, w.fractions)
    if (w?.kind === 'bar_chart' && w.ask !== undefined) return `la barra «${w.bars[w.ask]!.label}» llega a ${numberLabel(s.value, w.step, false)}${w.unit ? ` ${w.unit}` : ''}`
    return `${String(s.value).replace('.', ',')}${props.question.unit ? ` ${props.question.unit}` : ''}`
  }
  if (s.text) return s.text
  return ''
})
</script>

<template>
  <p class="text-sm"><span class="font-bold">Respuesta correcta:</span> <span v-html="html" /></p>
</template>
