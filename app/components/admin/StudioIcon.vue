<script setup lang="ts">
/** Iconos de trazo del editor de certificados (24 × 24, heredan el color del texto). */
const props = defineProps<{ name: string; size?: number }>()
const PATHS = {
  back: 'M15 18l-6-6 6-6',
  undo: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11',
  redo: 'M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 000 11H13',
  text: 'M5 6V4h14v2M12 4v16M9 20h6',
  shapes: 'M3 13h8v8H3zM17 3a4 4 0 110 8 4 4 0 010-8zM14 21l3.5-6 3.5 6z',
  image: 'M4 5h16v14H4zM4 15l4.5-4.5 4 4 2.5-2.5 5 5M15.5 9.5a1.5 1.5 0 100-.01',
  background: 'M4 4h16v16H4zM4 14l6-6M4 20l12-12M10 20l10-10M16 20l4-4',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
  courses: 'M3 7l9-4 9 4-9 4zM7 9v5c0 1.5 2.2 3 5 3s5-1.5 5-3V9M21 7v6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 110 6 3 3 0 010-6z',
  eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.2M6.2 6.3C3.6 8 2 12 2 12s3.5 7 10 7a9.7 9.7 0 005.6-1.7M9.9 9.9a3 3 0 004.2 4.2',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4',
  unlock: 'M6 11h12v10H6zM8 11V7a4 4 0 017.6-1.8',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
  alignLeft: 'M4 3v18M8 7h10v4H8zM8 13h6v4H8z',
  alignCenterH: 'M12 3v18M6 7h12v4H6zM8 13h8v4H8z',
  alignRight: 'M20 3v18M6 7h10v4H6zM10 13h6v4h-6z',
  alignTop: 'M3 4h18M7 8h4v10H7zM13 8h4v6h-4z',
  alignMiddle: 'M3 12h18M7 6h4v12H7zM13 8h4v8h-4z',
  alignBottom: 'M3 20h18M7 6h4v10H7zM13 10h4v6h-4z',
  zoomIn: 'M11 4a7 7 0 110 14 7 7 0 010-14zM21 21l-5-5M11 8v6M8 11h6',
  zoomOut: 'M11 4a7 7 0 110 14 7 7 0 010-14zM21 21l-5-5M8 11h6',
  fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
  check: 'M5 12l5 5 9-10',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
  textLeft: 'M4 6h16M4 10h10M4 14h16M4 18h10',
  textCenter: 'M4 6h16M7 10h10M4 14h16M7 18h10',
  textRight: 'M4 6h16M10 10h10M4 14h16M10 18h10',
} as const
const d = computed(() => PATHS[props.name as keyof typeof PATHS] ?? '')
</script>

<template>
  <svg :width="size ?? 18" :height="size ?? 18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path :d="d" />
  </svg>
</template>
