<script setup lang="ts">
/** Íconos pixel 8×8 originales, decorativos (aria-hidden). */
const props = defineProps<{ name: 'home' | 'book' | 'trophy' | 'user' | 'star' | 'flame' }>()

const icons: Record<string, string[]> = {
  home: ['...##...', '..####..', '.######.', '########', '.##..##.', '.##..##.', '.##..##.', '.######.'],
  book: ['########', '#..##..#', '#..##..#', '#..##..#', '#..##..#', '#..##..#', '########', '...##...'],
  trophy: ['########', '#.####.#', '#.####.#', '.######.', '..####..', '...##...', '..####..', '.######.'],
  user: ['..####..', '.######.', '.######.', '..####..', '........', '.######.', '########', '########'],
  star: ['...##...', '...##...', '########', '.######.', '..####..', '.##..##.', '##....##', '........'],
  flame: ['...#....', '...##...', '..###...', '..####..', '.######.', '.##.###.', '.#...##.', '..####..'],
}

const cells = computed(() => {
  const out: { x: number; y: number }[] = []
  icons[props.name]?.forEach((row, y) => [...row].forEach((c, x) => c === '#' && out.push({ x, y })))
  return out
})
</script>

<template>
  <svg viewBox="0 0 8 8" width="20" height="20" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">
    <rect v-for="(c, i) in cells" :key="i" :x="c.x" :y="c.y" width="1" height="1" />
  </svg>
</template>
