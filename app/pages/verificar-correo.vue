<script setup lang="ts">
definePageMeta({ middleware: 'auth', allowPending: true, allowNoOnboarding: true })
useSeoMeta({ title: 'Verifica tu correo' })

const { user, refresh, startSession, logout, homeFor } = useAuth()
const sending = ref(false)
const message = ref<{ tone: 'success' | 'error'; text: string } | null>(null)

/** Usuario de Firebase de este navegador (null si ingresó en otro dispositivo o cerró Firebase). */
async function firebaseUser() {
  const auth = useFirebaseAuth()
  await auth.authStateReady()
  return auth.currentUser
}

async function resend() {
  sending.value = true
  message.value = null
  try {
    const u = await firebaseUser()
    if (!u) {
      message.value = { tone: 'error', text: 'Para reenviar el enlace, cierra sesión e ingresa de nuevo con tu contraseña.' }
      return
    }
    const { sendEmailVerification } = await import('firebase/auth')
    await sendEmailVerification(u, actionCodeSettings())
    message.value = { tone: 'success', text: 'Te enviamos un nuevo enlace. Revisa también la carpeta de spam.' }
  } catch (e) {
    message.value = { tone: 'error', text: firebaseErrorMessage(e) }
  } finally {
    sending.value = false
  }
}

async function checkAgain() {
  message.value = null
  try {
    const u = await firebaseUser()
    let me = user.value
    if (u) {
      // Firebase guarda la verificación en la cuenta: se recarga y se renueva el token para avisarle al servidor.
      await u.reload()
      me = await startSession(await u.getIdToken(true))
    } else {
      me = await refresh()
    }
    if (me?.status === 'active') await navigateTo(homeFor(me))
    else message.value = { tone: 'error', text: 'Aún no vemos la verificación. Abre el enlace del correo.' }
  } catch (e) {
    message.value = { tone: 'error', text: firebaseErrorMessage(e) }
  }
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
      <h1 class="text-2xl font-bold">Revisa tu correo</h1>
      <p class="text-muted">
        Enviamos un enlace de confirmación a <strong class="break-all text-text">{{ user?.email }}</strong>.
        Ábrelo para activar tu cuenta y luego pulsa «Ya lo verifiqué».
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
