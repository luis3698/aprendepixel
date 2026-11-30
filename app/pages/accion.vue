<script setup lang="ts">
import { applyActionCode, confirmPasswordReset, signInWithEmailAndPassword, verifyPasswordResetCode } from 'firebase/auth'

/**
 * Página de acción de los correos de Firebase (verificar correo, restablecer contraseña, cambiar correo).
 * En producción se configura en Firebase → Authentication → Plantillas → «URL de acción»: https://<dominio>/accion
 */
useSeoMeta({ title: 'Cuenta', robots: 'noindex' })
const route = useRoute()
const mode = String(route.query.mode ?? '')
const oobCode = String(route.query.oobCode ?? '')
const { user, startSession, refresh, homeFor } = useAuth()

const state = ref<'loading' | 'reset' | 'done' | 'error'>('loading')
const message = ref('')
const resetEmail = ref('')
const form = reactive({ password: '', passwordConfirm: '' })
const errors = reactive({ password: '', passwordConfirm: '' })
const busy = ref(false)

onMounted(async () => {
  const auth = useFirebaseAuth()
  try {
    if (!oobCode) throw Object.assign(new Error(), { code: 'auth/invalid-action-code' })
    if (mode === 'resetPassword') {
      resetEmail.value = await verifyPasswordResetCode(auth, oobCode)
      state.value = 'reset'
    } else if (mode === 'verifyEmail') {
      await applyActionCode(auth, oobCode)
      await auth.authStateReady()
      if (auth.currentUser) {
        await auth.currentUser.reload()
        await startSession(await auth.currentUser.getIdToken(true)).catch(() => refresh())
      }
      message.value = '¡Listo! Tu correo quedó verificado.'
      state.value = 'done'
    } else if (mode === 'verifyAndChangeEmail' || mode === 'recoverEmail') {
      await applyActionCode(auth, oobCode)
      // Firebase cierra las sesiones tras cambiar el correo: se pide ingresar de nuevo.
      await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
      await import('firebase/auth').then(({ signOut }) => signOut(auth)).catch(() => {})
      user.value = null
      message.value = mode === 'recoverEmail' ? 'Recuperamos el correo anterior de tu cuenta. Ingresa de nuevo y cambia tu contraseña por seguridad.' : 'Tu correo se actualizó. Ingresa de nuevo con la dirección nueva.'
      state.value = 'done'
    } else {
      throw Object.assign(new Error(), { code: 'auth/invalid-action-code' })
    }
  } catch (e) {
    message.value = firebaseErrorMessage(e)
    state.value = 'error'
  }
})

async function submitReset() {
  errors.password = ''
  errors.passwordConfirm = ''
  const parsed = passwordSchema.safeParse(form.password)
  if (!parsed.success) errors.password = parsed.error.issues[0]?.message ?? 'Contraseña inválida.'
  if (form.password !== form.passwordConfirm) errors.passwordConfirm = 'Las contraseñas no coinciden.'
  if (errors.password || errors.passwordConfirm) return
  busy.value = true
  try {
    const auth = useFirebaseAuth()
    await confirmPasswordReset(auth, oobCode, form.password)
    // Ingresa con la nueva contraseña y cierra las demás sesiones abiertas (por si alguien más tenía acceso).
    const cred = await signInWithEmailAndPassword(auth, resetEmail.value, form.password)
    const me = await startSession(await cred.user.getIdToken(), { revokeOthers: true }).catch(() => null)
    message.value = 'Tu contraseña se cambió y cerramos las demás sesiones abiertas.'
    state.value = 'done'
    if (me) await navigateTo(homeFor(me))
  } catch (e) {
    message.value = firebaseErrorMessage(e)
    state.value = 'error'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col gap-6">
    <h1 class="text-2xl font-bold">{{ state === 'reset' ? 'Crea una contraseña nueva' : 'Tu cuenta' }}</h1>
    <div class="pixel-frame flex flex-col gap-5 p-6">
      <p v-if="state === 'loading'" class="text-muted">Revisando el enlace…</p>
      <form v-else-if="state === 'reset'" class="flex flex-col gap-5" novalidate @submit.prevent="submitReset">
        <p class="text-sm text-muted">Cuenta: <strong class="break-all text-text">{{ resetEmail }}</strong></p>
        <UiField v-model="form.password" label="Contraseña nueva" hint="Mínimo 8 caracteres, con letras y al menos un número." type="password" autocomplete="new-password" :error="errors.password" />
        <UiField v-model="form.passwordConfirm" label="Repite la contraseña" type="password" autocomplete="new-password" :error="errors.passwordConfirm" />
        <button class="btn btn-primary" :disabled="busy">{{ busy ? 'Guardando…' : 'Guardar contraseña' }}</button>
      </form>
      <template v-else>
        <UiAlert :tone="state === 'done' ? 'success' : 'error'">{{ message }}</UiAlert>
        <NuxtLink v-if="user" :to="homeFor(user)" class="btn btn-primary">Continuar</NuxtLink>
        <NuxtLink v-else :to="state === 'error' && mode === 'resetPassword' ? '/recuperar' : '/acceso'" class="btn btn-secondary">
          {{ state === 'error' && mode === 'resetPassword' ? 'Pedir un enlace nuevo' : 'Ir a ingresar' }}
        </NuxtLink>
      </template>
    </div>
  </div>
</template>
