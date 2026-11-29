/** Carga la sesión al iniciar. En páginas prerenderizadas se vuelve a consultar en el navegador. */
export default defineNuxtPlugin(async (nuxtApp) => {
  const { refresh, loaded } = useAuth()
  if (import.meta.server) {
    if (!nuxtApp.payload.prerenderedAt) await refresh()
    return
  }
  if (!loaded.value || nuxtApp.payload.prerenderedAt) {
    nuxtApp.hook('app:mounted', () => {
      refresh()
    })
  }
})
