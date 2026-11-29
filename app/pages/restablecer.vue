<script setup lang="ts">
useSeoMeta({ title: 'Nueva contraseña', robots: 'noindex' })

const route = useRoute()
const token = computed(() => (typeof route.query.token === 'string' ? route.query.token : ''))
const password = ref('')
const confirm = ref('')
const errors = reactive({ password: '', confirm: '', form: '' })
const done = ref(false)
const loading = ref(false)

async function submit() {
  Object.assign(errors, { password: '', confirm: '', form: '' })
  const parsed = passwordSchema.safeParse(password.value)
  if (!parsed.success) errors.password = parsed.error.issues[0]?.message ?? 'Contraseña inválida.'
  if (password.value !== confirm.value) errors.confirm = 'Las contraseñas no coinciden.'
  if (errors.password || errors.confirm) return
  loading.value = true
  try {
    await $fetch('/api/auth/reset-password', { method: 'POST', body: { token: token.value, password: password.value } })
    done.value = true
  } catch (e) {
    errors.form = apiError(e).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col gap-6">
    <h1 class="text-2xl font-bold">Crea una nueva contraseña</h1>
    <div class="pixel-frame flex flex-col gap-5 p-6">
      <template v-if="!token">
        <UiAlert tone="error">El enlace está incompleto. Pide uno nuevo.</UiAlert>
        <NuxtLink to="/recuperar" class="btn btn-secondary">Pedir enlace</NuxtLink>
      </template>
      <template v-else-if="done">
        <UiAlert tone="success">¡Listo! Tu contraseña cambió y cerramos las sesiones abiertas por seguridad.</UiAlert>
        <NuxtLink to="/acceso" class="btn btn-primary">Iniciar sesión</NuxtLink>
      </template>
      <form v-else class="flex flex-col gap-5" novalidate @submit.prevent="submit">
        <UiAlert v-if="errors.form" tone="error">
          {{ errors.form }} <NuxtLink to="/recuperar" class="underline">Pedir un enlace nuevo</NuxtLink>
        </UiAlert>
        <UiField v-model="password" label="Nueva contraseña" hint="Mínimo 8 caracteres, con letras y al menos un número." type="password" autocomplete="new-password" :error="errors.password" />
        <UiField v-model="confirm" label="Repite la contraseña" type="password" autocomplete="new-password" :error="errors.confirm" />
        <button class="btn btn-primary" :disabled="loading">{{ loading ? 'Guardando…' : 'Guardar contraseña' }}</button>
      </form>
    </div>
  </div>
</template>
