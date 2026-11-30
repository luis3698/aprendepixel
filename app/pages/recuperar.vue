<script setup lang="ts">
definePageMeta({ middleware: 'guest' })
useSeoMeta({ title: 'Recuperar acceso' })

const email = ref(useState<string>('prefill-email', () => '').value)
const error = ref('')
const sent = ref(false)
const loading = ref(false)

async function submit() {
  error.value = ''
  const parsed = emailSchema.safeParse(email.value)
  if (!parsed.success) {
    error.value = parsed.error.issues[0]?.message ?? 'Correo inválido.'
    return
  }
  loading.value = true
  try {
    // Firebase envía el correo con el enlace para crear una contraseña nueva.
    const { sendPasswordResetEmail } = await import('firebase/auth')
    await sendPasswordResetEmail(useFirebaseAuth(), parsed.data, actionCodeSettings()).catch((e) => {
      // Mensaje neutro: no se revela si el correo tiene cuenta.
      if ((e as { code?: string })?.code !== 'auth/user-not-found') throw e
    })
    sent.value = true
  } catch (e) {
    error.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col gap-6">
    <h1 class="text-2xl font-bold">Recuperar acceso</h1>
    <div class="pixel-frame flex flex-col gap-5 p-6">
      <template v-if="sent">
        <UiAlert tone="success">
          Si existe una cuenta con ese correo, te enviamos un enlace para crear una nueva contraseña. Revisa también la carpeta de spam.
        </UiAlert>
        <NuxtLink to="/acceso" class="btn btn-secondary">Volver a ingresar</NuxtLink>
      </template>
      <form v-else class="flex flex-col gap-5" novalidate @submit.prevent="submit">
        <p class="text-sm text-muted">Escribe el correo de tu cuenta y te enviaremos un enlace.</p>
        <UiField v-model="email" label="Correo electrónico" type="email" autocomplete="email" inputmode="email" :error="error" />
        <button class="btn btn-primary" :disabled="loading">{{ loading ? 'Enviando…' : 'Enviar enlace' }}</button>
        <NuxtLink to="/acceso" class="self-start text-sm underline">Volver</NuxtLink>
      </form>
    </div>
  </div>
</template>
