/** Carga la sesión al iniciar. En páginas prerenderizadas se vuelve a consultar en el navegador. */
export default defineNuxtPlugin(async (nuxtApp) => {
  const { refresh, loaded, user, syncServiceWorkerUser } = useAuth()
  if (import.meta.server) {
    if (!nuxtApp.payload.prerenderedAt) await refresh()
    return
  }
  nuxtApp.hook('app:mounted', async () => {
    if (!loaded.value || nuxtApp.payload.prerenderedAt) await refresh()
    // Siempre informar al service worker de quién es la sesión (aunque venga ya cargada desde el servidor):
    // si cambió la persona, borra las copias guardadas de la anterior.
    else syncServiceWorkerUser(user.value)
  })
})
