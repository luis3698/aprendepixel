<script setup lang="ts">
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth'
import { ACCOUNT_TYPES } from '#shared/utils/validation'

/**
 * Ingreso y registro con Firebase Authentication: Firebase valida la contraseña y envía los correos;
 * luego el servidor abre la sesión de AprendePixel (POST /api/auth/session).
 */
definePageMeta({ middleware: 'guest' })
useSeoMeta({ title: 'Ingresar' })

type Step = 'email' | 'login' | 'register'
const step = ref<Step>('email')
const loading = ref(false)
const formError = ref('')
const errors = reactive<Record<string, string>>({})

const form = reactive({
  email: '',
  emailConfirm: '',
  password: '',
  passwordConfirm: '',
  alias: '',
  accountType: 'student' as 'student' | 'teacher' | 'guardian',
  acceptTerms: false,
  packageCode: '',
})
const { startSession, homeFor } = useAuth()
/** La cuenta existe en Firebase pero falta el perfil (registro interrumpido): se completa sin crearla de nuevo. */
const completing = ref(false)
const route = useRoute()
/** El correo se pasa a /recuperar en memoria, nunca en la URL (privacidad). */
const prefillEmail = useState<string>('prefill-email', () => '')

const heading = computed(
  () => ({ email: 'Ingresa o crea tu cuenta', login: 'Escribe tu contraseña', register: 'Crea tu cuenta gratis' })[step.value],
)
const stepHeading = ref<HTMLElement>()

function resetErrors() {
  formError.value = ''
  Object.keys(errors).forEach((k) => delete errors[k])
}

/** Valida con el mismo esquema Zod que usa el servidor y muestra el primer error por campo. */
function validate(schema: { safeParse: (d: unknown) => { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } } }, data: unknown) {
  const r = schema.safeParse(data)
  if (r.success) return true
  for (const issue of r.error!.issues) {
    const key = String(issue.path[0] ?? 'form')
    errors[key] ??= issue.message
  }
  return false
}

async function goTo(next: Step) {
  step.value = next
  await nextTick()
  stepHeading.value?.focus()
}

async function submitEmail() {
  resetErrors()
  const parsed = emailSchema.safeParse(form.email)
  if (!parsed.success) {
    errors.email = parsed.error.issues[0]?.message ?? 'Escribe un correo válido.'
    return
  }
  loading.value = true
  try {
    const res = await $fetch('/api/auth/check-email', { method: 'POST', body: { email: form.email } })
    form.email = form.email.trim().toLowerCase()
    await goTo(res.next)
  } catch (e) {
    formError.value = apiError(e).message
  } finally {
    loading.value = false
  }
}

async function submitLogin() {
  resetErrors()
  if (!form.password) {
    errors.password = 'Escribe tu contraseña.'
    return
  }
  loading.value = true
  try {
    const cred = await signInWithEmailAndPassword(useFirebaseAuth(), form.email, form.password)
    try {
      const me = await startSession(await cred.user.getIdToken())
      const back = typeof route.query.volver === 'string' && /^\/(?![/\\])/.test(route.query.volver) ? route.query.volver : null
      await navigateTo(me?.status === 'active' && me.profile?.onboardingDone && back ? back : homeFor(me))
    } catch (e) {
      if ((e as { data?: { data?: { code?: string } } })?.data?.data?.code === 'registro_incompleto') {
        completing.value = true
        await goTo('register')
        formError.value = 'Tu cuenta quedó a medias: completa tu perfil para terminar el registro.'
        return
      }
      throw e
    }
  } catch (e) {
    formError.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}

async function submitRegister() {
  resetErrors()
  const profile = { alias: form.alias, accountType: form.accountType, acceptTerms: form.acceptTerms, packageCode: form.packageCode.trim() || undefined }
  if (completing.value) {
    // La cuenta de Firebase ya existe y la persona acaba de ingresar: solo falta el perfil.
    if (!validate(registerProfileSchema, profile)) {
      formError.value = 'Revisa los campos marcados.'
      return
    }
  } else {
    if (form.password !== form.passwordConfirm) errors.passwordConfirm = 'Las contraseñas no coinciden.'
    const ok = validate(registerSchema, form)
    if (!ok || errors.passwordConfirm) {
      formError.value = 'Revisa los campos marcados.'
      return
    }
  }
  loading.value = true
  try {
    const { available } = await $fetch('/api/auth/check-alias', { method: 'POST', body: { alias: form.alias } })
    if (!available) {
      errors.alias = 'Ese alias ya está en uso. Prueba con otro.'
      formError.value = errors.alias
      return
    }
    const auth = useFirebaseAuth()
    let fbUser = completing.value ? auth.currentUser : null
    const created = !fbUser
    if (!fbUser) {
      try {
        fbUser = (await createUserWithEmailAndPassword(auth, form.email, form.password)).user
      } catch (e) {
        if ((e as { code?: string })?.code === 'auth/email-already-in-use') {
          await goTo('login')
          formError.value = 'Ya existe una cuenta con ese correo. Escribe tu contraseña para ingresar.'
          return
        }
        throw e
      }
      await sendEmailVerification(fbUser, actionCodeSettings()).catch(() => {})
    }
    try {
      await startSession(await fbUser.getIdToken(), { register: profile })
    } catch (e) {
      // Si el servidor rechaza el perfil, se deshace la cuenta recién creada para poder reintentar.
      if (created) await fbUser.delete().catch(() => {})
      throw e
    }
    await navigateTo('/verificar-correo')
  } catch (e) {
    const { field } = apiError(e)
    const message = (e as { code?: string })?.code ? firebaseErrorMessage(e) : apiError(e).message
    if (field) errors[field] = message
    formError.value = message
  } finally {
    loading.value = false
  }
}

function changeEmail() {
  completing.value = false
  form.password = ''
  form.passwordConfirm = ''
  form.emailConfirm = ''
  resetErrors()
  goTo('email')
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col gap-6">
    <div class="flex items-center gap-4">
      <PixelPixiMascot :size="64" />
      <h1 ref="stepHeading" tabindex="-1" class="text-2xl font-bold">{{ heading }}</h1>
    </div>

    <div class="pixel-frame flex flex-col gap-5 p-6">
      <UiAlert v-if="route.query.correo === 'actualizado'" tone="success">Tu correo se actualizó. Entra de nuevo con la dirección nueva.</UiAlert>
      <UiAlert v-else-if="route.query.cuenta === 'eliminada'" tone="success">Tu cuenta y todos sus datos se eliminaron. ¡Gracias por aprender con nosotros!</UiAlert>
      <UiAlert v-if="formError" tone="error">{{ formError }}</UiAlert>

      <!-- Paso 1: correo -->
      <form v-if="step === 'email'" class="flex flex-col gap-5" novalidate @submit.prevent="submitEmail">
        <UiField v-model="form.email" label="Correo electrónico" type="email" autocomplete="email" inputmode="email" :error="errors.email" />
        <button class="btn btn-primary" :disabled="loading">{{ loading ? 'Revisando…' : 'Continuar' }}</button>
      </form>

      <!-- Paso 2a: contraseña -->
      <form v-else-if="step === 'login'" class="flex flex-col gap-5" novalidate @submit.prevent="submitLogin">
        <p class="text-sm text-muted">
          Ingresando como <strong class="break-all text-text">{{ form.email }}</strong>
          <button type="button" class="ml-1 underline hover:text-text" @click="changeEmail">Cambiar</button>
        </p>
        <UiField v-model="form.password" label="Contraseña" type="password" autocomplete="current-password" :error="errors.password" />
        <button class="btn btn-primary" :disabled="loading">{{ loading ? 'Ingresando…' : 'Iniciar sesión' }}</button>
        <NuxtLink to="/recuperar" class="self-start text-sm underline" @click="prefillEmail = form.email">
          Olvidé mi contraseña
        </NuxtLink>
      </form>

      <!-- Paso 2b: registro -->
      <form v-else class="flex flex-col gap-5" novalidate @submit.prevent="submitRegister">
        <p class="text-sm text-muted">
          <template v-if="completing">Completa el perfil de <strong class="break-all text-text">{{ form.email }}</strong>.</template>
          <template v-else>No encontramos una cuenta con <strong class="break-all text-text">{{ form.email }}</strong>.</template>
          <button type="button" class="ml-1 underline hover:text-text" @click="changeEmail">Cambiar correo</button>
        </p>
        <fieldset class="flex flex-col gap-2">
          <legend class="mb-1 font-bold">¿Cómo usarás AprendePixel?</legend>
          <label
            v-for="t in ACCOUNT_TYPES"
            :key="t.value"
            class="flex cursor-pointer items-start gap-3 rounded border-2 border-border p-3"
            :class="form.accountType === t.value && '!border-accent'"
          >
            <input v-model="form.accountType" type="radio" name="accountType" :value="t.value" class="mt-1 accent-[var(--color-accent)]">
            <span><strong>{{ t.label }}</strong><span class="block text-sm text-muted">{{ t.hint }}</span></span>
          </label>
        </fieldset>
        <UiField
          v-if="!completing"
          v-model="form.emailConfirm"
          label="Escribe de nuevo tu correo"
          hint="Así evitamos errores de digitación."
          type="email"
          autocomplete="off"
          inputmode="email"
          :error="errors.emailConfirm"
        />
        <UiField
          v-model="form.alias"
          label="Alias"
          hint="Es el nombre que verán otros. No uses tu nombre completo."
          autocomplete="nickname"
          :error="errors.alias"
        />
        <UiField
          v-if="!completing"
          v-model="form.password"
          label="Contraseña"
          hint="Mínimo 8 caracteres, con letras y al menos un número."
          type="password"
          autocomplete="new-password"
          :error="errors.password"
        />
        <UiField v-if="!completing" v-model="form.passwordConfirm" label="Repite la contraseña" type="password" autocomplete="new-password" :error="errors.passwordConfirm" />
        <UiField
          v-model="form.packageCode"
          label="Código de tu colegio (opcional)"
          hint="Si tu colegio te dio un código como PX-7K3MQ2, escríbelo aquí."
          autocomplete="off"
          :error="errors.packageCode"
        />
        <div class="flex flex-col gap-1">
          <label class="flex items-start gap-3">
            <input v-model="form.acceptTerms" type="checkbox" class="mt-1 size-5 accent-[var(--color-accent)]" :aria-invalid="!!errors.acceptTerms">
            <span class="text-sm">
              Leí y acepto los términos y el
              <NuxtLink to="/privacidad" target="_blank" class="underline">aviso de privacidad</NuxtLink>.
              Si soy menor de edad, mi acudiente está de acuerdo.
            </span>
          </label>
          <p v-if="errors.acceptTerms" class="text-sm font-bold text-danger" role="alert">{{ errors.acceptTerms }}</p>
        </div>
        <button class="btn btn-primary" :disabled="loading">{{ loading ? 'Creando cuenta…' : 'Crear cuenta' }}</button>
      </form>
    </div>

    <p class="text-center text-sm text-muted">Los cursos son gratuitos. Nunca te pediremos datos de pago.</p>
  </div>
</template>
