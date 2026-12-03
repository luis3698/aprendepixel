<script setup lang="ts">
/**
 * Asignación inteligente: con un clic, cada estudiante recibe una lección de su competencia más débil.
 * Muestra el resultado de la última asignación y el estado de los refuerzos del grupo.
 */
const props = defineProps<{ groupId: string }>()
const emit = defineEmits<{ assigned: [] }>()

type Item = { id: number; alias: string; competencia: string; lessonTitle: string; courseTitle: string; assignedAt: string; completed: boolean }
const { data, refresh } = await useFetch<{ items: Item[] }>(`/api/teacher/groups/${props.groupId}/refuerzos`, { server: false, default: () => ({ items: [] }) })

const busy = ref(false)
const msg = ref<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null)
const omitidos = ref<{ alias: string; motivo?: string }[]>([])

async function asignar() {
  if (!confirm('¿Asignar a cada estudiante una lección de su competencia más débil? Recibirán un aviso.')) return
  busy.value = true
  msg.value = null
  try {
    const r = await $fetch<{ resultado: { alias: string; competencia: string | null; leccion: string | null; motivo?: string }[] }>(`/api/teacher/groups/${props.groupId}/refuerzos`, { method: 'POST' })
    const ok = r.resultado.filter((x) => x.leccion).length
    omitidos.value = r.resultado.filter((x) => !x.leccion)
    msg.value = { tone: ok ? 'success' : 'info', text: ok ? `Se asignaron refuerzos a ${ok} estudiante(s).` : 'Ningún estudiante tiene todavía suficientes respuestas para saber qué reforzar.' }
    await refresh()
    emit('assigned')
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
const pendientes = computed(() => data.value.items.filter((i) => !i.completed).length)
const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
</script>

<template>
  <section class="pixel-frame flex flex-col gap-3 p-5" aria-labelledby="refuerzos">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 id="refuerzos" class="font-bold">Refuerzo personalizado</h2>
        <p class="mt-1 max-w-prose text-sm text-muted">
          Asigna a cada estudiante una lección que trabaja <strong>su</strong> competencia más débil, del grado más cercano al suyo y que aún no haya hecho. Los estudiantes sin suficientes respuestas se omiten.
        </p>
      </div>
      <button type="button" class="btn btn-primary" :disabled="busy" @click="asignar">{{ busy ? 'Asignando…' : '✨ Asignar refuerzos' }}</button>
    </div>
    <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>
    <details v-if="omitidos.length" class="text-sm">
      <summary class="cursor-pointer text-muted">{{ omitidos.length }} estudiante(s) sin refuerzo</summary>
      <ul class="mt-1 list-disc pl-5 text-muted">
        <li v-for="o in omitidos" :key="o.alias">{{ o.alias }}: {{ o.motivo }}</li>
      </ul>
    </details>

    <div v-if="data.items.length" class="overflow-x-auto">
      <p class="text-sm text-muted">{{ data.items.length }} refuerzo(s) asignados · {{ pendientes }} pendiente(s)</p>
      <table class="mt-2 w-full min-w-[560px] text-sm">
        <caption class="sr-only">Refuerzos personalizados asignados en el grupo</caption>
        <thead>
          <tr class="text-left text-muted">
            <th scope="col" class="py-2 pr-3 font-normal">Estudiante</th>
            <th scope="col" class="py-2 pr-3 font-normal">Competencia</th>
            <th scope="col" class="py-2 pr-3 font-normal">Lección</th>
            <th scope="col" class="py-2 pr-3 font-normal">Asignado</th>
            <th scope="col" class="py-2 font-normal">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in data.items" :key="i.id" class="border-t border-border">
            <th scope="row" class="py-2 pr-3 text-left font-bold">{{ i.alias }}</th>
            <td class="py-2 pr-3">{{ i.competencia }}</td>
            <td class="py-2 pr-3">{{ i.lessonTitle }} <span class="text-xs text-muted">· {{ i.courseTitle }}</span></td>
            <td class="py-2 pr-3 text-muted">{{ fmt(i.assignedAt) }}</td>
            <td class="py-2" :class="i.completed ? 'font-bold text-accent' : 'text-muted'">{{ i.completed ? '✓ Hecho' : 'Pendiente' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
