/** Aplica las preferencias de accesibilidad al iniciar y cada vez que cambia la sesión. */
export default defineNuxtPlugin((nuxtApp) => {
  const { load } = usePreferences()
  const { user } = useAuth()
  nuxtApp.hook('app:mounted', load)
  watch(() => user.value?.id, () => load())
})
