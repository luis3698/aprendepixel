<script setup lang="ts">
/** Ajustes de la cuenta: correo, cambio de correo, cerrar sesión y eliminar la cuenta. */
const { user, logout } = useAuth()
const route = useRoute()

const email = reactive({ newEmail: '', password: '', sent: false, error: '', field: '' })
const removal = reactive({ password: '', confirmText: '', error: '', busy: false })

async function requestEmailChange() {
  Object.assign(email, { error: '', field: '' })
  try {
    await $fetch('/api/account/email', { method: 'POST', body: { newEmail: email.newEmail, password: email.password } })
    Object.assign(email, { sent: true, password: '' })
  } catch (e) {
    const { message, field } = apiError(e)
    Object.assign(email, { error: message, field: field ?? '' })
  }
}

async function deleteAccount() {
  removal.error = ''
  removal.busy = true
  try {
    await $fetch('/api/account/delete', { method: 'POST', body: { password: removal.password, confirmText: removal.confirmText } })
    await useOffline().clearUserData()
    user.value = null
    await navigateTo('/acceso?cuenta=eliminada')
  } catch (e) {
    removal.error = apiError(e).message
  } finally {
    removal.busy = false
  }
}
const statusMsg = computed(() =>
  route.query.correo === 'invalido' ? 'El enlace para cambiar el correo no es válido o ya venció.' : route.query.correo === 'en-uso' ? 'No pudimos usar ese correo. Prueba con otro.' : '',
)
</script>

<template>
  <section class="pixel-frame flex flex-col gap-5 p-6" aria-labelledby="cuenta-title">
    <h2 id="cuenta-title" class="text-lg font-bold">Cuenta</h2>
    <UiAlert v-if="statusMsg" tone="error">{{ statusMsg }}</UiAlert>
    <p class="text-sm text-muted">Correo: <span class="break-all text-text">{{ user?.email }}</span></p>

    <details class="rounded border-2 border-border p-4">
      <summary class="cursor-pointer font-bold">Cambiar mi correo</summary>
      <UiAlert v-if="email.sent" tone="success" class="mt-3">
        Si el correo está disponible, te enviamos un enlace para confirmarlo. El cambio se aplica al abrirlo (vence en 24 horas).
      </UiAlert>
      <form v-else class="mt-3 flex flex-col gap-4" novalidate @submit.prevent="requestEmailChange">
        <UiField v-model="email.newEmail" label="Correo nuevo" type="email" autocomplete="email" inputmode="email" :error="email.field === 'newEmail' ? email.error : ''" />
        <UiField v-model="email.password" label="Tu contraseña actual" type="password" autocomplete="current-password" :error="email.field === 'password' ? email.error : ''" />
        <UiAlert v-if="email.error && !email.field" tone="error">{{ email.error }}</UiAlert>
        <button class="btn btn-secondary self-start">Enviar enlace de confirmación</button>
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
