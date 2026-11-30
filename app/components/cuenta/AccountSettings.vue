<script setup lang="ts">
import { signInWithEmailAndPassword, signOut, verifyBeforeUpdateEmail } from 'firebase/auth'

/**
 * Ajustes de la cuenta con Firebase: cambio de correo, cerrar sesión y eliminar la cuenta.
 * Las acciones delicadas piden la contraseña: se vuelve a ingresar en Firebase para obtener un token reciente.
 */
const { user, logout } = useAuth()

const email = reactive({ newEmail: '', password: '', sent: false, error: '', field: '', busy: false })
const removal = reactive({ password: '', confirmText: '', error: '', busy: false })

/** Ingresa de nuevo en Firebase con la contraseña (sirve aunque Firebase haya cerrado su sesión en este navegador). */
async function reauthenticate(password: string) {
  return (await signInWithEmailAndPassword(useFirebaseAuth(), user.value!.email, password)).user
}

async function requestEmailChange() {
  Object.assign(email, { error: '', field: '' })
  const parsed = emailSchema.safeParse(email.newEmail)
  if (!parsed.success) return Object.assign(email, { error: parsed.error.issues[0]?.message ?? 'Correo inválido.', field: 'newEmail' })
  if (!email.password) return Object.assign(email, { error: 'Escribe tu contraseña.', field: 'password' })
  email.busy = true
  try {
    const fbUser = await reauthenticate(email.password)
    // Firebase envía un enlace al correo nuevo; el cambio se aplica cuando la persona lo abre.
    await verifyBeforeUpdateEmail(fbUser, parsed.data, actionCodeSettings())
    Object.assign(email, { sent: true, password: '' })
  } catch (e) {
    const code = (e as { code?: string })?.code
    Object.assign(email, { error: firebaseErrorMessage(e), field: code === 'auth/invalid-credential' || code === 'auth/wrong-password' ? 'password' : '' })
  } finally {
    email.busy = false
  }
}

async function deleteAccount() {
  removal.error = ''
  removal.busy = true
  try {
    const fbUser = await reauthenticate(removal.password)
    await $fetch('/api/account/delete', { method: 'POST', body: { idToken: await fbUser.getIdToken(true), confirmText: removal.confirmText } })
    await signOut(useFirebaseAuth()).catch(() => {})
    await useOffline().clearUserData()
    user.value = null
    await navigateTo('/acceso?cuenta=eliminada')
  } catch (e) {
    removal.error = (e as { code?: string })?.code ? firebaseErrorMessage(e) : apiError(e).message
  } finally {
    removal.busy = false
  }
}
</script>

<template>
  <section class="pixel-frame flex flex-col gap-5 p-6" aria-labelledby="cuenta-title">
    <h2 id="cuenta-title" class="text-lg font-bold">Cuenta</h2>
    <p class="text-sm text-muted">Correo: <span class="break-all text-text">{{ user?.email }}</span></p>

    <details class="rounded border-2 border-border p-4">
      <summary class="cursor-pointer font-bold">Cambiar mi correo</summary>
      <UiAlert v-if="email.sent" tone="success" class="mt-3">
        Te enviamos un enlace al correo nuevo. El cambio se aplica cuando lo abras; después tendrás que ingresar de nuevo.
      </UiAlert>
      <form v-else class="mt-3 flex flex-col gap-4" novalidate @submit.prevent="requestEmailChange">
        <UiField v-model="email.newEmail" label="Correo nuevo" type="email" autocomplete="email" inputmode="email" :error="email.field === 'newEmail' ? email.error : ''" />
        <UiField v-model="email.password" label="Tu contraseña actual" type="password" autocomplete="current-password" :error="email.field === 'password' ? email.error : ''" />
        <UiAlert v-if="email.error && !email.field" tone="error">{{ email.error }}</UiAlert>
        <button class="btn btn-secondary self-start" :disabled="email.busy">{{ email.busy ? 'Enviando…' : 'Enviar enlace de confirmación' }}</button>
      </form>
    </details>

    <div class="flex flex-wrap gap-3">
      <button type="button" class="btn btn-secondary" @click="logout">Cerrar sesión</button>
    </div>

    <details class="rounded border-2 border-danger/50 p-4">
      <summary class="cursor-pointer font-bold text-danger">Eliminar mi cuenta</summary>
      <div class="mt-3 flex flex-col gap-4">
        <p class="text-sm text-muted">
          Se borrarán <strong class="text-text">para siempre</strong> tu perfil, progreso, puntos, insignias, respuestas, grupos y vínculos con acudientes.
          Esta acción no se puede deshacer. Si eres menor de edad, hazlo junto con tu acudiente.
        </p>
        <form class="flex flex-col gap-4" novalidate @submit.prevent="deleteAccount">
          <UiField v-model="removal.password" label="Tu contraseña" type="password" autocomplete="current-password" />
          <UiField v-model="removal.confirmText" label='Escribe "ELIMINAR" para confirmar' autocomplete="off" />
          <UiAlert v-if="removal.error" tone="error">{{ removal.error }}</UiAlert>
          <button class="btn self-start border-danger bg-danger/20 text-danger" :disabled="removal.busy || removal.confirmText.trim().toUpperCase() !== 'ELIMINAR'">
            {{ removal.busy ? 'Eliminando…' : 'Eliminar mi cuenta para siempre' }}
          </button>
        </form>
      </div>
    </details>
  </section>
</template>
