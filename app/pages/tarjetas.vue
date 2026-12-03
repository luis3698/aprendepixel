<script setup lang="ts">
definePageMeta({ middleware: ['auth'] })
useSeoMeta({ title: 'Tarjetas de memoria' })

type Tarjeta = { key: string; term: string; definitionHtml: string; course: string; box: number | null }
type Datos = { sesion: Tarjeta[]; stats: { total: number; dominadas: number; enRepaso: number; paraHoy: number; nuevas: number }; cursos: { slug: string; title: string }[] }

const route = useRoute()
const router = useRouter()
const curso = ref((route.query.curso as string) ?? '')
const { data, refresh, error } = await useFetch<Datos>('/api/flashcards', { query: computed(() => ({ curso: curso.value || undefined })) })
watch(curso, (c) => router.replace({ query: c ? { curso: c } : {} }))

const i = ref(0)
const volteada = ref(false)
const resultados = ref({ sabia: 0, aunNo: 0 })
const enviando = ref(false)
const actual = computed(() => data.value?.sesion[i.value] ?? null)
const terminada = computed(() => !!data.value?.sesion.length && i.value >= data.value.sesion.length)
watch(data, () => {
  i.value = 0
  volteada.value = false
  resultados.value = { sabia: 0, aunNo: 0 }
})

async function responder(sabia: boolean) {
  if (!actual.value || enviando.value) return
  enviando.value = true
  try {
    await $fetch('/api/flashcards/answer', { method: 'POST', body: { key: actual.value.key, sabia } })
    resultados.value[sabia ? 'sabia' : 'aunNo']++
    volteada.value = false
    i.value++
  } finally {
    enviando.value = false
  }
}
function onKey(e: KeyboardEvent) {
  if (!actual.value || (e.target as HTMLElement)?.closest('select, input, textarea')) return
  if (e.key === ' ' && !volteada.value) {
    e.preventDefault()
    volteada.value = true
  } else if (volteada.value && (e.key === '1' || e.key === '2')) responder(e.key === '2')
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="mx-auto flex max-w-2xl flex-col gap-6">
    <header class="flex flex-col gap-2">
      <p class="pixel-title text-xs text-accent">Tarjetas de memoria</p>
      <h1 class="text-3xl font-bold">Repasa las palabras clave</h1>
      <CursosNav />
      <p class="max-w-prose text-muted">
        Las tarjetas salen del glosario de tus cursos. Piensa qué significa la palabra, voltea la tarjeta y di con honestidad si la sabías:
        las que te cuestan vuelven mañana y las que dominas, cada vez más espaciadas.
      </p>
    </header>

    <UiAlert v-if="error" tone="error">{{ apiError(error).message }}</UiAlert>

    <template v-if="data">
      <div class="flex flex-wrap items-end gap-4">
        <label class="flex flex-col gap-1 text-sm">
          <span class="font-bold">Curso</span>
          <select v-model="curso">
            <option value="">Todos mis cursos</option>
            <option v-for="c in data.cursos" :key="c.slug" :value="c.slug">{{ c.title }}</option>
          </select>
        </label>
        <dl class="flex flex-1 flex-wrap justify-end gap-4 text-sm">
          <div><dt class="text-xs text-muted">Para hoy</dt><dd class="font-bold">{{ data.stats.paraHoy }}</dd></div>
          <div><dt class="text-xs text-muted">En repaso</dt><dd class="font-bold">{{ data.stats.enRepaso }}</dd></div>
          <div><dt class="text-xs text-muted">Dominadas</dt><dd class="font-bold text-accent">{{ data.stats.dominadas }} de {{ data.stats.total }}</dd></div>
        </dl>
      </div>

      <p v-if="!data.stats.total" class="pixel-frame p-6 text-center text-muted">
        Aún no hay tarjetas: inscríbete en un curso y aparecerán las palabras clave de su glosario. <NuxtLink to="/cursos" class="underline">Ver cursos</NuxtLink>
      </p>
      <p v-else-if="!data.sesion.length" class="pixel-frame p-6 text-center">🎉 ¡Listo por hoy! No tienes tarjetas pendientes. Vuelve mañana.</p>

      <section v-else-if="terminada" class="pixel-frame flex flex-col items-center gap-3 p-8 text-center" aria-live="polite">
        <p class="text-4xl" aria-hidden="true">🧠</p>
        <h2 class="pixel-title text-sm">¡Sesión terminada!</h2>
        <p>Sabías <strong class="text-accent">{{ resultados.sabia }}</strong> y te faltaron <strong class="text-warning">{{ resultados.aunNo }}</strong>. Las que te faltaron vuelven mañana.</p>
        <button type="button" class="btn btn-primary" @click="refresh()">Buscar más tarjetas</button>
      </section>

      <section v-else-if="actual" class="flex flex-col gap-4" aria-live="polite">
        <div class="flex items-center gap-3 text-sm text-muted">
          <span>Tarjeta {{ i + 1 }} de {{ data.sesion.length }}</span>
          <span class="h-2 flex-1 overflow-hidden rounded-sm bg-surface-2" aria-hidden="true"><span class="block h-full bg-accent" :style="{ width: `${(i / data.sesion.length) * 100}%` }" /></span>
          <span v-if="actual.box === null" class="rounded bg-accent/15 px-1.5 text-xs text-accent">Nueva</span>
        </div>
        <button
          type="button"
          class="pixel-frame flex min-h-56 flex-col items-center justify-center gap-3 p-8 text-center"
          :aria-label="volteada ? undefined : `Voltear la tarjeta: ${actual.term}`"
          :disabled="volteada"
          @click="volteada = true"
        >
          <span class="text-xs text-muted">{{ actual.course }}</span>
          <span class="text-3xl font-bold">{{ actual.term }}</span>
          <span v-if="volteada" class="prose-pixel max-w-md text-lg" v-html="actual.definitionHtml" />
          <span v-else class="text-sm text-muted">¿Qué significa? Piénsalo y toca para voltear (o pulsa Espacio).</span>
        </button>
        <div v-if="volteada" class="grid grid-cols-2 gap-3">
          <button type="button" class="btn btn-secondary" :disabled="enviando" @click="responder(false)">😕 Aún no <span class="text-xs text-muted">(1)</span></button>
          <button type="button" class="btn btn-primary" :disabled="enviando" @click="responder(true)">😃 Lo sabía <span class="text-xs">(2)</span></button>
        </div>
      </section>
    </template>
  </div>
</template>
