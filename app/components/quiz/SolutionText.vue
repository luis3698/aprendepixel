<script setup lang="ts">
import type { PublicQuestion, Solution } from '~/types/learning'

/** Muestra la respuesta correcta en texto (después de responder). */
const props = defineProps<{ question: PublicQuestion; solution: Solution }>()
/** Texto plano escapado antes de mezclarlo con HTML (las etiquetas ya vienen escapadas del servidor). */
const esc = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const label = (k: string) => props.question.options?.find((o) => o.key === k)?.labelHtml ?? esc(k)

const html = computed(() => {
  const s = props.solution
  if (s.options) return s.options.map(label).join(' · ')
  if (s.order) return s.order.map((k, i) => `${i + 1}. ${label(k)}`).join(' → ')
  if (s.pairs) return Object.entries(s.pairs).map(([k, v]) => `${label(k)} → ${esc(String(v))}`).join(' · ')
  if (s.value !== undefined) {
    const w = props.question.widget
    if (w?.kind === 'fraction') return `sombrear ${s.value} de ${w.parts} partes`
    if (w?.kind === 'number_line') return numberLabel(s.value, w.step, w.fractions)
    if (w?.kind === 'bar_chart' && w.ask !== undefined) return esc(`la barra «${w.bars[w.ask]!.label}» llega a ${numberLabel(s.value, w.step, false)}${w.unit ? ` ${w.unit}` : ''}`)
    return esc(`${String(s.value).replace('.', ',')}${props.question.unit ? ` ${props.question.unit}` : ''}`)
  }
  if (s.text) return esc(s.text)
  return ''
})
</script>

<template>
  <p class="text-sm"><span class="font-bold">Respuesta correcta:</span> <span v-html="html" /></p>
</template>
