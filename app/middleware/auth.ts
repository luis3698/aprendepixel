/**
 * Páginas privadas. Uso: definePageMeta({ middleware: 'auth' }).
 * meta.allowPending: permite cuentas sin verificar. meta.allowNoOnboarding: permite perfil incompleto.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const { user, loaded, refresh } = useAuth()
  if (!loaded.value || !user.value) await refresh()
  const me = user.value
  if (!me) return navigateTo({ path: '/acceso', query: { volver: to.fullPath } })
  if (me.status === 'pending' && !to.meta.allowPending) return navigateTo('/verificar-correo')
  if (me.status === 'active' && !me.profile?.onboardingDone && !to.meta.allowNoOnboarding) return navigateTo('/bienvenida')
})
