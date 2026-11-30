/**
 * Páginas del sitio de administración: exige sesión con rol admin; si no, envía al ingreso de administración.
 * La protección real está en la API (requireRole(event, 'admin')).
 */
export default defineNuxtRouteMiddleware(async () => {
  const { user, loaded, refresh } = useAuth()
  if (!loaded.value || !user.value) await refresh()
  if (!user.value?.roles.includes('admin')) return navigateTo('/admin/acceso')
})
