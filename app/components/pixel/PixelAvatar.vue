<script setup lang="ts">
/** Avatares pixel art originales (12×12). El código coincide con la tabla `avatars`. */
const props = withDefaults(defineProps<{ code?: string | null; size?: number; name?: string; locked?: boolean }>(), {
  code: 'pixi',
  size: 48,
  name: undefined,
  locked: false,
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
  'zorro-veloz': {
    palette: { o: '#431407', f: '#f97316', w: '#fff7ed', k: '#0b120e' },
    map: ['.o........o.', 'ofo......ofo', 'offo....offo', 'offfoooofffo', 'offffffffffo', 'ofwkffffkwfo', 'offffffffffo', '.owwwffwwwo.', '..owwkkwwo..', '...owwwwo...', '....oooo....', '............'],
  },
  'perezoso-lector': {
    palette: { o: '#292524', b: '#a8a29e', d: '#57534e', c: '#f5f5f4', k: '#0b120e', g: '#4ade80' },
    map: ['...oooooo...', '..obbbbbbo..', '.obccccccbo.', '.obdkccdkbo.', '.obccccccbo.', '.obbcddcbbo.', '..obbccbbo..', '.oggggggggo.', '.ogkgggkggo.', '.oggggggggo.', '..oooooooo..', '............'],
  },
  'buho-guia': {
    palette: { o: '#1c1917', b: '#a16207', w: '#fef3c7', k: '#0b120e', a: '#f97316' },
    map: ['.o........o.', '.oo......oo.', '.obboooobbo.', 'obbbbbbbbbbo', 'obwwbbbbwwbo', 'obwkbaabkwbo', 'obbbbaabbbbo', 'obwbwbbwbwbo', 'obbwbwwbwbbo', '.obbbbbbbbo.', '..oa.oo.ao..', '............'],
  },
  'jaguar-saber': {
    palette: { o: '#1c1917', y: '#f59e0b', s: '#78350f', w: '#fef3c7', k: '#0b120e', g: '#22c55e' },
    map: ['.oo......oo.', 'oyyo....oyyo', 'oyyyooooyyyo', 'oyysyyyysyyo', 'oyygkyygkyyo', 'oysyyyyyysyo', 'oyyywkkwyyyo', '.oyyywwyyyo.', '..oysyysyo..', '...oyyyyo...', '....oooo....', '............'],
  },
  'condor-andino': {
    palette: { o: '#0b0b0b', b: '#27272a', w: '#f4f4f5', p: '#fca5a5', y: '#fbbf24', k: '#0b120e' },
    map: ['............', '....oooo....', '...oppppo...', '...opkppo...', '...oppyyyo..', '..owwwwwwo..', 'obbbbbbbbbbo', 'obbwbbbbwbbo', '.obbbbbbbbo.', '..obbbbbbo..', '...oy..yo...', '............'],
  },
  'mago-numeros': {
    palette: { o: '#1e1b4b', h: '#6366f1', s: '#fde047', c: '#fcd5b5', k: '#0b120e', b: '#e5e7eb', r: '#4f46e5' },
    map: ['.....oo.....', '....ohho....', '...ohshho...', '..ohhhhhho..', '.oooooooooo.', '..occcccco..', '..ockcckco..', '..obbbbbbo..', '.orbbbbbbro.', '.orrbbbbrro.', 'orrsrrrrsrro', 'oooooooooooo'],
  },
  'ballena-memoria': {
    palette: { o: '#0c4a6e', b: '#0ea5e9', l: '#bae6fd', w: '#ffffff', k: '#0b120e', t: '#67e8f9' },
    map: ['....t..t....', '.....tt.....', '............', '..oooooo....', '.obbbbbbo..o', 'obwkbbbbbooo', 'obbbbbbbbbbo', 'ollllllbbbo.', '.olllllbbo..', '..ooooooo...', '............', '............'],
  },
  'fenix-pixel': {
    palette: { o: '#450a0a', r: '#ef4444', y: '#fbbf24', a: '#f97316', k: '#0b120e' },
    map: ['.....yy.....', '....orro....', '...orkrro...', '...orrryo...', 'y..orrrro..y', 'ry.oaaaao.yr', 'rraoaaaaoarr', '.rraaaaaarr.', '..raayyaar..', '...oayyao...', '...y.yy.y...', '............'],
  },
  'titi-gris': {
    palette: { o: '#292524', f: '#a8a29e', c: '#fde2c4', k: '#0b120e', w: '#ffffff' },
    map: ['............', '..oo....oo..', '.offoooooffo', 'offffffffffo', 'offccccccffo', 'ofckwccwkcfo', 'ofccccccccfo', 'offcckkccffo', '.offccccffo.', '..offffffo..', '...oooooo...', '............'],
  },
  'tucan-viajero': {
    palette: { o: '#0b0b0b', b: '#1f2937', w: '#fefce8', y: '#facc15', r: '#f97316', e: '#60a5fa' },
    map: ['............', '...oooo.....', '..obbbbo....', '.obbweboooo.', '.obbwwbyyyro', '.obbwwbyyrro', '.obbbbboooo.', '..obbbbbo...', '..obbbbbo...', '...obbbo....', '....o.o.....', '............'],
  },
  'oso-anteojos': {
    palette: { o: '#0b0b0b', b: '#292524', c: '#fde68a', k: '#0b120e', n: '#57534e' },
    map: ['.oo......oo.', 'obbo....obbo', 'obbboooobbbo', 'obbbbbbbbbbo', 'obccbbbbccbo', 'obckcbbckcbo', 'obccbbbbccbo', 'obbbcnncbbbo', '.obbccccbbo.', '..obbbbbbo..', '...oooooo...', '............'],
  },
  'rana-dorada': {
    palette: { o: '#713f12', y: '#facc15', l: '#fef08a', k: '#0b120e', w: '#ffffff' },
    map: ['............', '..ooo..ooo..', '.owkwoowkwo.', '.oyyyyyyyyo.', 'oyyyyyyyyyyo', 'oyyokkkkoyyo', 'oyyyyyyyyyyo', '.oyllllllyo.', 'oyyoyyyyoyyo', 'oyo.oooo.oyo', 'oo........oo', '............'],
  },
  'delfin-rosado': {
    palette: { o: '#831843', p: '#f9a8d4', l: '#fce7f3', k: '#0b120e', b: '#38bdf8' },
    map: ['............', '......oo....', '.....opo....', '..ooooppoo..', '.oppppppppo.', 'oppkppppppoo', 'ollllppppppo', '.oooopppppo.', '....oopppo..', '..bb..oppo..', 'bbbbbboobbbb', 'bbbbbbbbbbbb'],
  },
  'chiguiro-zen': {
    palette: { o: '#422006', c: '#a16207', d: '#713f12', k: '#0b120e', g: '#4ade80', y: '#fde047' },
    map: ['.....yy.....', '....oooo....', '..ooccccoo..', '.occcccccco.', '.ocdkccckdo.', 'occcccccccco', 'occccddcccco', 'occcdkkdccco', '.occcccccco.', '.ogggggggggo', 'oooooooooooo', '............'],
  },
}

const sprite = computed(() => SPRITES[props.code ?? 'pixi'] ?? SPRITES.pixi!)
</script>

<template>
  <span class="relative inline-flex shrink-0 items-center justify-center rounded border-2 border-border bg-surface-2 p-1">
    <PixelSprite :map="sprite.map" :palette="sprite.palette" :size="size" :label="name" :class="locked && 'opacity-40 grayscale'" />
    <span v-if="locked" class="absolute bottom-0 right-0 rounded-sm bg-bg px-1 text-xs leading-tight" aria-hidden="true">🔒</span>
  </span>
</template>
