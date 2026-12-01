/** PUT /api/admin/settings/chat — enciende o apaga el chat educativo para todo el sitio. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, chatSettingsSchema)
  const before = await getChatSettings(true)
  await setChatSettings(data, admin.id)
  if (before.enabled !== data.enabled) {
    await audit(event, data.enabled ? 'settings.chat_on' : 'settings.chat_off', 'settings', 'chat', data.enabled ? 'Activó el chat educativo' : `Desactivó el chat educativo${data.message ? `: «${data.message.slice(0, 120)}»` : ''}`)
  } else {
    await audit(event, 'settings.chat_edit', 'settings', 'chat', 'Cambió el mensaje del chat educativo')
  }
  return data
})
