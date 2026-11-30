<script setup lang="ts">
/** Calendario de estudio: elige los días y la hora en que estudias; AprendePixel te recuerda por notificación. */
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Mi plan de estudio', robots: 'noindex' })

const { data, refresh } = await useFetch<{ plan: StudySlot[]; pushDevices: number }>('/api/me/study-plan')

type Day = { weekday: number; on: boolean; time: string; minutes: number }
// La semana empieza el lunes en la pantalla.
const ORDER = [1, 2, 3, 4, 5, 6, 0]
const days = ref<Day[]>(
  ORDER.map((wd) => {
    const s = data.value?.plan.find((p) => p.weekday === wd)
    return { weekday: wd, on: !!s, time: s?.time ?? '16:00', minutes: s?.minutes ?? 20 }
  }),
)
const plan = computed<StudySlot[]>(() => days.value.filter((d) => d.on).map((d) => ({ weekday: d.weekday, time: d.time, minutes: d.minutes })))
const totalMinutes = computed(() => plan.value.reduce((a, p) => a + p.minutes, 0))
const next = computed(() => nextSession(plan.value))
const saving = ref(false)
const msg = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const dirty = ref(false)
watch(days, () => (dirty.value = true), { deep: true })

async function save() {
  msg.value = null
  saving.value = true
  try {
    await $fetch('/api/me/study-plan', { method: 'PUT', body: { plan: plan.value } })
    dirty.value = false
    await refresh()
    msg.value = { tone: 'success', text: plan.value.length ? '¡Plan guardado! Te avisaremos a esas horas.' : 'Plan borrado. Ya no recibirás recordatorios.' }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    saving.value = false
  }
}
function preset(kind: 'weekdays' | 'three' | 'clear') {
  for (const d of days.value) d.on = kind === 'weekdays' ? d.weekday >= 1 && d.weekday <= 5 : kind === 'three' ? [1, 3, 5].includes(d.weekday) : false
}
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <header>
      <h1 class="pixel-title text-xl">Mi plan de estudio</h1>
      <p class="mt-2 text-muted">Elige qué días y a qué hora estudias. A esa hora te enviaremos un recordatorio, salvo que ese día ya hayas estudiado.</p>
    </header>

    <section class="grid gap-4 sm:grid-cols-3" aria-label="Resumen">
      <div class="pixel-frame p-4"><p class="text-sm text-muted">Días por semana</p><p class="text-2xl font-bold">{{ plan.length }}</p></div>
      <div class="pixel-frame p-4"><p class="text-sm text-muted">Minutos por semana</p><p class="text-2xl font-bold">{{ totalMinutes }}</p></div>
      <div class="pixel-frame p-4">
        <p class="text-sm text-muted">Próxima sesión</p>
        <p class="text-lg font-bold">{{ next ? `${next.inDays === 0 ? 'Hoy' : next.inDays === 1 ? 'Mañana' : WEEKDAYS[next.weekday]} · ${formatTime(next.time)}` : '—' }}</p>
      </div>
    </section>

    <section class="pixel-frame flex flex-col gap-3 p-5" aria-labelledby="dias-title">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 id="dias-title" class="font-bold">Días y horas</h2>
        <div class="flex flex-wrap gap-2 text-sm">
          <button type="button" class="btn btn-secondary !min-h-9" @click="preset('weekdays')">Lunes a viernes</button>
          <button type="button" class="btn btn-secondary !min-h-9" @click="preset('three')">3 días</button>
          <button type="button" class="btn btn-secondary !min-h-9" @click="preset('clear')">Ninguno</button>
        </div>
      </div>
      <ul class="flex flex-col gap-2">
        <li v-for="d in days" :key="d.weekday" class="flex flex-wrap items-center gap-3 rounded border-2 p-3" :class="d.on ? 'border-accent' : 'border-border'">
          <label class="flex min-w-32 cursor-pointer items-center gap-2 font-bold">
            <input v-model="d.on" type="checkbox" class="size-5 accent-[var(--color-accent)]">
            {{ WEEKDAYS[d.weekday] }}
          </label>
          <template v-if="d.on">
            <label class="flex items-center gap-2 text-sm">
              Hora
              <input v-model="d.time" type="time" min="05:00" max="22:00" step="300" class="rounded border-2 border-border bg-surface p-2">
            </label>
            <label class="flex items-center gap-2 text-sm">
              Minutos
              <select v-model.number="d.minutes" class="rounded border-2 border-border bg-surface p-2">
                <option v-for="m in [10, 15, 20, 30, 45, 60, 90]" :key="m" :value="m">{{ m }}</option>
              </select>
            </label>
          </template>
          <span v-else class="text-sm text-muted">Descanso</span>
        </li>
      </ul>
      <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>
      <button type="button" class="btn btn-primary self-start" :disabled="saving" @click="save">{{ saving ? 'Guardando…' : dirty ? 'Guardar mi plan' : 'Plan guardado ✓' }}</button>
    </section>

    <UiAlert v-if="plan.length && !data?.pushDevices" tone="info">
      Para recibir los recordatorios, activa las notificaciones en este dispositivo 👇
    </UiAlert>
    <ClientOnly><CuentaPushSettings /></ClientOnly>
  </div>
</template>
