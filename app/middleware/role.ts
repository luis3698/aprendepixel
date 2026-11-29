/**
 * Páginas para un rol específico. Uso: definePageMeta({ middleware: ['auth', 'role'], role: 'teacher' }).
 * Los administradores pueden entrar a las páginas de editor.
 * La protección real está en la API (requireRole); esto solo evita mostrar pantallas vacías.
 */
export default defineNuxtRouteMiddleware((to) => {
  const { user, homeFor } = useAuth()
  const role = to.meta.role as string | undefined
  if (!role || !user.value) return
  const roles = user.value.roles as string[]
  const allowed = roles.includes(role) || (role === 'editor' && roles.includes('admin'))
  if (!allowed) return navigateTo(homeFor(user.value))
})
