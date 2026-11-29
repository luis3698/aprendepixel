/**
 * Páginas para un rol específico. Uso: definePageMeta({ middleware: ['auth', 'role'], role: 'teacher' }).
 * La protección real está en la API (requireRole); esto solo evita mostrar pantallas vacías.
 */
export default defineNuxtRouteMiddleware((to) => {
  const { user, homeFor } = useAuth()
  const role = to.meta.role as string | undefined
  if (role && user.value && !user.value.roles.includes(role as never)) return navigateTo(homeFor(user.value))
})
