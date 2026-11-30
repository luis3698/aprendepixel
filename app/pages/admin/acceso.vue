<script setup lang="ts">
import { signInWithEmailAndPassword, signOut } from 'firebase/auth'

/** Ingreso al sitio de administración (Firebase + rol admin). */
definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Ingreso · Administración', robots: 'noindex' })

const { user, startSession } = useAuth()
const form = reactive({ email: '', password: '' })
const error = ref('')
const busy = ref(false)

if (user.value?.roles.includes('admin')) await navigateTo('/admin')

async function submit() {
  error.value = ''
  busy.value = true
  try {
    const auth = useFirebaseAuth()
    const cred = await signInWithEmailAndPassword(auth, form.email.trim(), form.password)
    const me = await startSession(await cred.user.getIdToken())
    if (!me?.roles.includes('admin')) {
      // No es administrador: se cierra la sesión recién abierta.
      await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
      await signOut(auth).catch(() => {})
      user.value = null
      error.value = 'Esta cuenta no tiene permisos de administración.'
      return
    }
    await navigateTo('/admin')
  } catch (e) {
    error.value = (e as { code?: string })?.code ? firebaseErrorMessage(e) : apiError(e).message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="adm-card" style="max-width: 400px; margin: 40px auto; width: 100%">
    <h1 style="margin-bottom: 4px">Ingreso de administración</h1>
    <p class="adm-muted" style="margin-bottom: 16px">Solo para cuentas con rol de administrador.</p>
    <form class="adm-field" style="gap: 14px" novalidate @submit.prevent="submit">
      <div class="adm-field">
        <label for="adm-email">Correo</label>
        <input id="adm-email" v-model="form.email" class="adm-input" type="email" autocomplete="username" required>
      </div>
      <div class="adm-field">
        <label for="adm-pass">Contraseña</label>
        <input id="adm-pass" v-model="form.password" class="adm-input" type="password" autocomplete="current-password" required>
      </div>
      <p v-if="error" class="adm-alert error" role="alert">{{ error }}</p>
      <button class="adm-btn" :disabled="busy || !form.email || !form.password">{{ busy ? 'Ingresando…' : 'Ingresar' }}</button>
      <NuxtLink to="/recuperar" class="adm-muted">¿Olvidaste la contraseña?</NuxtLink>
    </form>
  </div>
</template>
