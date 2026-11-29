<script setup lang="ts">
definePageMeta({ middleware: 'auth', allowNoOnboarding: true })
useSeoMeta({ title: 'Configura tu perfil' })

const route = useRoute()
const { user, refresh } = useAuth()
type Catalog = { grades: { number: number; name: string; level: string }[]; avatars: { code: string; name: string; isDefault: boolean }[] }
const { data: catalog } = await useFetch<Catalog>('/api/catalog/onboarding')
type AvatarOption = { code: string; name: string; unlocked: boolean; badge: { name: string; description: string } | null }
const { data: myAvatars } = await useFetch<{ avatars: AvatarOption[] }>('/api/me/avatars')
// Se muestran los disponibles; los bloqueados se ven en el perfil. Si falla la carga, se usa el catálogo base.
const avatarOptions = computed(() =>
  myAvatars.value?.avatars.filter((a) => a.unlocked || a.code === form.avatarCode) ?? catalog.value?.avatars.slice(0, 6) ?? [],
)

const p = user.value?.profile
const form = reactive({
  gradeNumber: p?.gradeNumber ?? null as number | null,
  municipalityCode: p?.municipalityCode ?? null as string | null,
  schoolId: p?.schoolId ?? null as number | null,
  avatarCode: p?.avatarCode ?? 'pixi',
})
const error = ref('')
const saving = ref(false)

const gradesByLevel = computed(() => {
  const groups = new Map<string, Catalog['grades']>()
  for (const g of catalog.value?.grades ?? []) groups.set(g.level, [...(groups.get(g.level) ?? []), g])
  return [...groups]
})

async function save() {
  error.value = ''
  if (!form.gradeNumber) {
    error.value = 'Elige tu grado para continuar.'
    return
  }
  saving.value = true
  try {
    await $fetch('/api/profile/onboarding', { method: 'PUT', body: form })
    await refresh()
    await navigateTo('/perfil?bienvenida=1')
  } catch (e) {
    error.value = apiError(e).message
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-2xl flex-col gap-6">
    <UiAlert v-if="route.query.verificado" tone="success">¡Correo verificado! Tu cuenta está activa.</UiAlert>
    <div class="flex items-center gap-4">
      <PixelPixiMascot :size="72" mood="happy" />
      <div>
        <h1 class="text-2xl font-bold">¡Hola, {{ user?.profile?.alias }}!</h1>
        <p class="text-muted">Configuremos tu perfil en tres pasos cortos.</p>
      </div>
    </div>

    <form class="flex flex-col gap-6" novalidate @submit.prevent="save">
      <!-- 1. Grado -->
      <section class="pixel-frame p-6">
        <fieldset class="flex flex-col gap-4">
          <legend class="mb-2 text-lg font-bold">1. ¿En qué grado estás?</legend>
          <div v-for="[level, grades] in gradesByLevel" :key="level" class="flex flex-col gap-2">
            <p class="text-sm font-bold text-muted">{{ level }}</p>
            <div class="flex flex-wrap gap-2">
              <label v-for="g in grades" :key="g.number" class="cursor-pointer">
                <input v-model="form.gradeNumber" type="radio" name="grade" :value="g.number" :aria-label="`${g.name} grado`" class="peer sr-only">
                <span class="btn btn-secondary !min-h-11 !px-4 peer-checked:!border-accent peer-checked:!bg-accent/15 peer-checked:!text-accent peer-focus-visible:outline-3 peer-focus-visible:outline-focus">
                  {{ g.name }}
                </span>
              </label>
            </div>
          </div>
        </fieldset>
      </section>

      <!-- 2. Ubicación y colegio -->
      <section class="pixel-frame p-6">
        <CuentaLocationSchoolPicker legend="2. ¿Dónde estudias?" :initial-school-name="p?.schoolName" v-model:municipality="form.municipalityCode" v-model:school="form.schoolId" />
      </section>

      <!-- 3. Avatar -->
      <section class="pixel-frame p-6">
        <fieldset class="flex flex-col gap-4">
          <legend class="mb-2 text-lg font-bold">3. Elige tu avatar</legend>
          <p class="-mt-2 text-sm text-muted">Usamos avatares pixel en lugar de fotos para proteger tu privacidad. Desbloquea más ganando insignias.</p>
          <div class="grid grid-cols-3 gap-3 sm:grid-cols-6">
            <label v-for="a in avatarOptions" :key="a.code" class="cursor-pointer">
              <input v-model="form.avatarCode" type="radio" name="avatar" :value="a.code" :aria-label="a.name" class="peer sr-only">
              <span class="flex flex-col items-center gap-2 rounded border-2 border-transparent p-2 text-center text-xs peer-checked:border-accent peer-checked:bg-accent/10 peer-focus-visible:outline-3 peer-focus-visible:outline-focus">
                <PixelAvatar :code="a.code" :size="48" />
                {{ a.name }}
              </span>
            </label>
          </div>
        </fieldset>
      </section>

      <UiAlert v-if="error" tone="error">{{ error }}</UiAlert>
      <button class="btn btn-primary self-end" :disabled="saving">{{ saving ? 'Guardando…' : 'Guardar y empezar' }}</button>
    </form>
  </div>
</template>
