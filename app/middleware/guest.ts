/** Páginas solo para visitantes (acceso, recuperar): si ya hay sesión, enviar a su destino. */
export default defineNuxtRouteMiddleware(async () => {
  const { user, loaded, refresh, homeFor } = useAuth()
  if (!loaded.value) await refresh()
  if (user.value) return navigateTo(homeFor(user.value))
})
