<script setup lang="ts">
/** Avatares pixel art originales (12×12). El código coincide con la tabla `avatars`. */
const props = withDefaults(defineProps<{ code?: string | null; size?: number; name?: string }>(), {
  code: 'pixi',
  size: 48,
  name: undefined,
})

const SPRITES: Record<string, { map: string[]; palette: Record<string, string> }> = {
  pixi: {
    palette: { o: '#052e16', g: '#4ade80', l: '#86efac', w: '#e8f3ec', k: '#0b120e', r: '#f9a8d4' },
    map: ['............', '..oooooooo..', '.ollllllllo.', '.oggggggggo.', '.ogwwggwwgo.', '.ogwkggwkgo.', '.orggggggro.', '.oggkkkkggo.', '.oggggggggo.', '..oooooooo..', '...o....o...', '............'],
  },
  'gato-astronauta': {
    palette: { o: '#1e293b', h: '#cbd5e1', v: '#7dd3fc', c: '#fb923c', k: '#0b120e', w: '#ffffff' },
    map: ['..oooooooo..', '.ohhhhhhhho.', 'ohvvvvvvvvho', 'ohvcvccvcvho', 'ohvckccckvho', 'ohvccwwccvho', 'ohvvvvvvvvho', '.ohhhhhhhho.', '..ohhhhhho..', '.ohhohhohho.', '.ohhohhohho.', '..oo....oo..'],
  },
  'robot-lector': {
    palette: { o: '#0f172a', m: '#94a3b8', d: '#64748b', e: '#4ade80', b: '#fcd34d', r: '#f87171' },
    map: ['.....rr.....', '.....oo.....', '..oooooooo..', '.ommmmmmmmo.', '.omeemmeemo.', '.ommmmmmmmo.', '.omddddddmo.', '..oooooooo..', '.obbbbbbbbo.', '.obbbobbbbo.', '.obbbobbbbo.', '..oooooooo..'],
  },
  colibri: {
    palette: { o: '#052e16', g: '#22c55e', t: '#14b8a6', p: '#f472b6', k: '#0b120e', y: '#fde047' },
    map: ['............', '......ooo...', '.....ogggo..', '....oggkgoyy', '...otgggo...', '..otttgo....', '.otttttgo...', 'otppttttgo..', '.oottpttgo..', '...ooottgo..', '......ooo...', '............'],
  },
  'dragon-cafetero': {
    palette: { o: '#14532d', g: '#16a34a', l: '#86efac', w: '#ffffff', k: '#0b120e', c: '#92400e', y: '#fbbf24' },
    map: ['..y.....y...', '..oo...oo...', '.ogggoooggo.', '.oggwkggwko.', '.oggggggggo.', '.ogllllllgo.', '..oggggggo..', '.ogggoogggo.', 'ogggo..occco', 'ogggo..occco', '.ooo....ooo.', '............'],
  },
  'tortuga-sabia': {
    palette: { o: '#1c1917', s: '#a16207', d: '#713f12', g: '#84cc16', k: '#0b120e', w: '#e8f3ec' },
    map: ['............', '...oooo.....', '..osdsdo....', '.osdsdsdo...', 'osdsdsdsdooo', 'osssssssogwo', '.oooooooogko', '.ogo..ogoggo', '.ogo..ogooo.', '..o....o....', '............', '............'],
  },
}

const sprite = computed(() => SPRITES[props.code ?? 'pixi'] ?? SPRITES.pixi!)
</script>

<template>
  <span class="inline-flex shrink-0 items-center justify-center rounded border-2 border-border bg-surface-2 p-1">
    <PixelSprite :map="sprite.map" :palette="sprite.palette" :size="size" :label="name" />
  </span>
</template>
