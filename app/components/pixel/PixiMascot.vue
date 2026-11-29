<script setup lang="ts">
/** Pixi: mascota original de AprendePixel (un bloque verde con lentes de lectura). */
withDefaults(defineProps<{ size?: number; mood?: 'idle' | 'happy' }>(), { size: 96, mood: 'idle' })

const palette = {
  o: '#052e16', // contorno
  g: '#4ade80', // cuerpo
  l: '#86efac', // brillo
  d: '#22c55e', // sombra
  w: '#e8f3ec', // ojos
  k: '#0b120e', // pupilas
  y: '#fcd34d', // libro
  r: '#f9a8d4', // mejillas
}

const idle = [
  '...oooooooo...',
  '..ollllllllo..',
  '.olgggggggggo.',
  '.oggwwggwwggo.',
  '.oggwkggwkggo.',
  '.ogrggggggrgo.',
  '.ogggoooogggo.',
  '.oggggggggggo.',
  '.odddddddddo..',
  '..oooooooooo..',
  '...yyy..yyy...',
  '..oyyyooyyyo..',
]

const happy = [
  '...oooooooo...',
  '..ollllllllo..',
  '.olgggggggggo.',
  '.oggoggggoggo.',
  '.ogowoggowogo.',
  '.ogrggggggrgo.',
  '.oggoggggoggo.',
  '.ogggoooogggo.',
  '.odddddddddo..',
  '..oooooooooo..',
  '.y..........y.',
  'oyy........yyo',
]
</script>

<template>
  <PixelSprite
    :map="mood === 'happy' ? happy : idle"
    :palette="palette"
    :size="size"
    :label="mood === 'happy' ? 'Pixi, la mascota, celebrando' : 'Pixi, la mascota de AprendePixel'"
  />
</template>
