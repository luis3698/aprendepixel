<script setup lang="ts">
/** Etiqueta de color con el estado editorial de un curso. */
defineProps<{ status: CourseStatus }>()
const TONES: Record<CourseStatus, string> = {
  draft: 'border-muted text-muted',
  review: 'border-warning text-warning',
  published: 'border-accent text-accent',
  archived: 'border-border text-muted',
}
</script>

<template>
  <span class="inline-block rounded border-2 px-2 py-0.5 text-xs font-bold" :class="TONES[status]">{{ COURSE_STATUS_LABELS[status] }}</span>
</template>
