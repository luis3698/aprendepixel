/** Vigila la conexión y envía las acciones pendientes cuando vuelve. */
export default defineNuxtPlugin((nuxtApp) => {
  const { online, flush, countPending, readDownloads } = useOffline()
  const { user } = useAuth()

  const update = async () => {
    online.value = navigator.onLine
    if (online.value) await flush()
  }
  window.addEventListener('online', update)
  window.addEventListener('offline', update)
  nuxtApp.hook('app:mounted', async () => {
    readDownloads()
    await countPending()
    await update()
  })
  watch(() => user.value?.id, () => countPending())
})
