<script setup lang="ts">
/** Una pregunta del foro con sus respuestas, para responder, marcar como resuelta, reportar u ocultar. */
definePageMeta({ middleware: 'auth' })

type Post = { id: string; body: string; by_staff: boolean; status: string; created_at: string; alias: string | null; avatar: string | null; mine: boolean; reports?: number }
type Thread = { id: string; title: string; body: string; resolved: boolean; status: string; createdAt: string; alias: string; avatar: string | null; mine: boolean; reports?: number }
type Detail = { course: { slug: string; title: string }; canModerate: boolean; isStaff: boolean; thread: Thread; posts: Post[] }

const route = useRoute()
const slug = String(route.params.slug)
const id = String(route.params.id)
const { data, error, refresh } = await useFetch<Detail>(`/api/forum/thread/${id}`)
useSeoMeta({ title: () => data.value?.thread.title ?? 'Foro', robots: 'noindex' })

const reply = ref('')
const sending = ref(false)
const msg = ref<{ tone: 'error' | 'success'; text: string } | null>(null)
async function send() {
  msg.value = null
  const check = moderateText(reply.value)
  if (!check.ok) return (msg.value = { tone: 'error', text: check.message })
  sending.value = true
  try {
    await $fetch(`/api/forum/thread/${id}/posts`, { method: 'POST', body: { body: reply.value } })
    reply.value = ''
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    sending.value = false
  }
}
async function patchThread(body: { resolved?: boolean; status?: 'visible' | 'hidden' }) {
  msg.value = null
  try {
    await $fetch(`/api/forum/thread/${id}`, { method: 'PATCH', body })
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
async function setPost(p: Post, status: 'visible' | 'hidden') {
  if (status === 'hidden' && !confirm(p.mine ? '¿Borrar tu respuesta?' : '¿Ocultar esta respuesta?')) return
  try {
    await $fetch(`/api/forum/posts/${p.id}`, { method: 'PATCH', body: { status } })
    await refresh()
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
async function report(type: 'thread' | 'post', targetId: string) {
  if (!confirm('¿Reportar este mensaje al equipo de AprendePixel por ser irrespetuoso o inapropiado?')) return
  try {
    await $fetch('/api/forum/report', { method: 'POST', body: { type, id: targetId } })
    msg.value = { tone: 'success', text: 'Gracias por avisar. El equipo revisará el mensaje.' }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  }
}
const fmt = (d: string) => new Date(d).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-5">
    <UiAlert v-if="error" tone="error">{{ apiError(error).message }} <NuxtLink :to="`/cursos/${slug}/foro`" class="underline">Volver al foro</NuxtLink></UiAlert>
    <template v-else-if="data">
      <nav aria-label="Ruta de navegación" class="text-sm text-muted">
        <NuxtLink :to="`/cursos/${slug}`" class="underline hover:text-text">{{ data.course.title }}</NuxtLink> ›
        <NuxtLink :to="`/cursos/${slug}/foro`" class="underline hover:text-text">Foro</NuxtLink>
      </nav>

      <article class="pixel-frame flex flex-col gap-3 p-5" :class="data.thread.status === 'hidden' && 'opacity-70'">
        <div class="flex items-center gap-3">
          <PixelAvatar :code="data.thread.avatar" :size="40" />
          <div>
            <p class="font-bold">{{ data.thread.alias }}{{ data.thread.mine ? ' (tú)' : '' }}</p>
            <p class="text-xs text-muted">{{ fmt(data.thread.createdAt) }}</p>
          </div>
          <span v-if="data.thread.resolved" class="ml-auto rounded bg-accent/20 px-2 py-1 text-xs text-accent">✓ Resuelta</span>
        </div>
        <h1 class="text-2xl font-bold">{{ data.thread.title }}</h1>
        <p class="whitespace-pre-wrap">{{ data.thread.body }}</p>
        <p v-if="data.thread.status === 'hidden'" class="text-sm text-danger">Esta pregunta está oculta{{ data.thread.reports ? ` (${data.thread.reports} reportes)` : '' }}.</p>
        <div class="flex flex-wrap gap-2 text-sm">
          <button v-if="data.thread.mine || data.isStaff" type="button" class="btn btn-secondary" @click="patchThread({ resolved: !data.thread.resolved })">
            {{ data.thread.resolved ? 'Marcar como no resuelta' : '✓ Marcar como resuelta' }}
          </button>
          <button v-if="data.canModerate" type="button" class="btn btn-secondary" @click="patchThread({ status: data.thread.status === 'hidden' ? 'visible' : 'hidden' })">
            {{ data.thread.status === 'hidden' ? 'Mostrar pregunta' : 'Ocultar pregunta' }}
          </button>
          <button v-else-if="data.thread.mine && data.thread.status !== 'hidden'" type="button" class="btn btn-secondary" @click="patchThread({ status: 'hidden' })">Borrar mi pregunta</button>
          <button v-if="!data.thread.mine" type="button" class="text-muted underline" @click="report('thread', data.thread.id)">⚑ Reportar</button>
        </div>
      </article>

      <h2 class="font-bold">{{ data.posts.length }} {{ data.posts.length === 1 ? 'respuesta' : 'respuestas' }}</h2>
      <article v-for="p in data.posts" :key="p.id" class="pixel-frame flex flex-col gap-2 p-4" :class="[p.by_staff && 'border-info', p.status === 'hidden' && 'opacity-60']">
        <div class="flex flex-wrap items-center gap-2">
          <PixelAvatar :code="p.avatar" :size="28" />
          <span class="font-bold">{{ p.alias ?? 'Estudiante' }}{{ p.mine ? ' (tú)' : '' }}</span>
          <span v-if="p.by_staff" class="rounded bg-info/20 px-2 text-xs text-info">Docente / equipo</span>
          <span v-if="p.status === 'hidden'" class="rounded bg-danger/20 px-2 text-xs text-danger">Oculta{{ p.reports ? ` · ${p.reports} reportes` : '' }}</span>
          <span class="ml-auto text-xs text-muted">{{ fmt(p.created_at) }}</span>
        </div>
        <p class="whitespace-pre-wrap">{{ p.body }}</p>
        <div class="flex flex-wrap gap-3 text-sm">
          <button v-if="data.canModerate" type="button" class="text-muted underline" @click="setPost(p, p.status === 'hidden' ? 'visible' : 'hidden')">{{ p.status === 'hidden' ? 'Mostrar' : 'Ocultar' }}</button>
          <button v-else-if="p.mine && p.status !== 'hidden'" type="button" class="text-muted underline" @click="setPost(p, 'hidden')">Borrar</button>
          <button v-if="!p.mine" type="button" class="text-muted underline" @click="report('post', p.id)">⚑ Reportar</button>
        </div>
      </article>

      <UiAlert v-if="msg" :tone="msg.tone">{{ msg.text }}</UiAlert>
      <form v-if="data.thread.status !== 'hidden'" class="pixel-frame flex flex-col gap-3 p-5" @submit.prevent="send">
        <label class="flex flex-col gap-1">
          <span class="font-bold">Tu respuesta</span>
          <textarea v-model="reply" rows="4" maxlength="3000" required class="rounded border-2 border-border bg-surface p-3" placeholder="Explica con tus palabras. Si puedes, da un ejemplo." />
        </label>
        <p class="text-xs text-muted">🛡 Sé respetuoso y no compartas datos personales.</p>
        <button class="btn btn-primary self-start" :disabled="sending || reply.trim().length < 2">{{ sending ? 'Enviando…' : 'Responder' }}</button>
      </form>
    </template>
  </div>
</template>
