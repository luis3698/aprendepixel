<script setup lang="ts">
definePageMeta({ middleware: 'auth', allowPending: true, allowNoOnboarding: true })
useSeoMeta({ title: 'Verifica tu correo' })

const route = useRoute()
const { user, refresh, logout, homeFor } = useAuth()
const invalid = computed(() => route.query.estado === 'invalido')
const sending = ref(false)
const message = ref<{ tone: 'success' | 'error'; text: string } | null>(null)

async function resend() {
  sending.value = true
  message.value = null
  try {
    await $fetch('/api/auth/resend-verification', { method: 'POST' })
    message.value = { tone: 'success', text: 'Te enviamos un nuevo enlace. Revisa también la carpeta de spam.' }
  } catch (e) {
    message.value = { tone: 'error', text: apiError(e).message }
  } finally {
    sending.value = false
  }
}

async function checkAgain() {
  const me = await refresh()
  if (me?.status === 'active') await navigateTo(homeFor(me))
  else message.value = { tone: 'error', text: 'Aún no vemos la verificación. Abre el enlace del correo.' }
}
</script>

<template>
  <section class="pixel-frame mx-auto flex max-w-lg flex-col items-center gap-5 p-8 text-center">
    <PixelPixiMascot :size="96" />
    <template v-if="user?.status === 'active'">
      <h1 class="text-2xl font-bold">¡Tu correo ya está verificado!</h1>
      <NuxtLink :to="homeFor(user)" class="btn btn-primary">Continuar</NuxtLink>
    </template>
    <template v-else>
      <h1 class="text-2xl font-bold">{{ invalid ? 'El enlace no es válido' : 'Revisa tu correo' }}</h1>
      <p class="text-muted">
        <template v-if="invalid">El enlace ya se usó o venció. Pide uno nuevo con el botón de abajo.</template>
        <template v-else>
          Enviamos un enlace de confirmación a <strong class="break-all text-text">{{ user?.email }}</strong>.
          Ábrelo para activar tu cuenta. El enlace vence en 24 horas.
        </template>
      </p>
      <UiAlert v-if="message" :tone="message.tone">{{ message.text }}</UiAlert>
      <div class="flex flex-wrap justify-center gap-3">
        <button class="btn btn-primary" :disabled="sending" @click="resend">{{ sending ? 'Enviando…' : 'Reenviar enlace' }}</button>
        <button class="btn btn-secondary" @click="checkAgain">Ya lo verifiqué</button>
      </div>
      <button class="text-sm underline text-muted hover:text-text" @click="logout">Usar otro correo (cerrar sesión)</button>
    </template>
  </section>
</template>
