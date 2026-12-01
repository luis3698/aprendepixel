/** GET /api/site/status — ajustes públicos del sitio que necesita la interfaz (p. ej. si el chat educativo está activo). */
export default defineEventHandler(async (event) => {
  const chat = await getChatSettings()
  setHeader(event, 'Cache-Control', 'no-store')
  return { chat: { enabled: chat.enabled, message: chat.enabled ? '' : chat.message } }
})
