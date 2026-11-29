<script setup lang="ts">
/** Galería de avatares: elegir entre los desbloqueados y ver cómo conseguir los demás. */
type AvatarOption = { code: string; name: string; unlocked: boolean; badge: { name: string; description: string; how: string } | null }

const { user, refresh } = useAuth()
const { data, refresh: reload } = await useFetch<{ avatars: AvatarOption[] }>('/api/me/avatars')
const message = ref<{ tone: 'success' | 'error'; text: string } | null>(null)
const saving = ref('')

const unlockedCount = computed(() => data.value?.avatars.filter((a) => a.unlocked).length ?? 0)
const current = computed(() => user.value?.profile?.avatarCode)

async function choose(a: AvatarOption) {
  if (!a.unlocked || a.code === current.value) return
  message.value = null
  saving.value = a.code
  try {
    await $fetch('/api/profile/avatar', { method: 'PATCH', body: { avatarCode: a.code } })
    await refresh()
    message.value = { tone: 'success', text: `¡Ahora eres ${a.name}!` }
  } catch (e) {
    message.value = { tone: 'error', text: apiError(e).message }
    await reload()
  } finally {
    saving.value = ''
  }
}
</script>

<template>
  <section v-if="data" class="pixel-frame flex flex-col gap-4 p-6" aria-labelledby="avatares-title">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="avatares-title" class="text-lg font-bold">Mis avatares</h2>
      <span class="text-sm text-muted">{{ unlockedCount }}/{{ data.avatars.length }} desbloqueados</span>
    </div>
    <p class="-mt-2 text-sm text-muted">Gana insignias en cursos, simulacros, el diagnóstico y el repaso para desbloquear nuevos avatares.</p>
    <UiAlert v-if="message" :tone="message.tone">{{ message.text }}</UiAlert>
    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <li v-for="a in data.avatars" :key="a.code">
        <button
          type="button"
          class="flex h-full w-full flex-col items-center gap-2 rounded border-2 p-3 text-center text-xs"
          :class="[a.code === current ? 'border-accent bg-accent/10' : 'border-border', a.unlocked ? 'hover:border-accent/70' : 'cursor-not-allowed']"
          :aria-pressed="a.code === current"
          :aria-disabled="!a.unlocked"
          :aria-label="a.unlocked ? `Usar avatar ${a.name}` : `${a.name}, bloqueado. Para desbloquearlo: ${a.badge?.how}`"
          :disabled="saving !== ''"
          @click="choose(a)"
        >
          <PixelAvatar :code="a.code" :size="48" :locked="!a.unlocked" />
          <span class="font-bold">{{ a.name }}</span>
          <span v-if="a.code === current" class="text-accent">En uso</span>
          <span v-else-if="!a.unlocked" class="text-muted">🔒 {{ a.badge?.how }}</span>
          <span v-else-if="saving === a.code" class="text-muted">Guardando…</span>
        </button>
      </li>
    </ul>
  </section>
</template>
