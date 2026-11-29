<script setup lang="ts">
/** Lista de términos y definiciones (lista de definiciones semántica: <dl>). */
defineProps<{ terms: { term: string; definitionHtml: string }[] }>()
</script>

<template>
  <dl class="flex flex-col gap-3">
    <div v-for="t in terms" :key="t.term" class="border-l-4 border-accent/60 pl-3">
      <dt class="font-bold">{{ t.term }}</dt>
      <dd class="text-sm text-muted" v-html="t.definitionHtml" />
    </div>
  </dl>
</template>
