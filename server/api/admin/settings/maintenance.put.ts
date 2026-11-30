/** PUT /api/admin/settings/maintenance — activa o desactiva el modo mantenimiento. */
export default defineEventHandler(async (event) => {
  const admin = await requireRole(event, 'admin')
  const data = await readValidated(event, maintenanceSchema)
  const before = await getMaintenance(true)
  await setMaintenance(data, admin.id)
  if (before.enabled !== data.enabled) {
    await audit(event, data.enabled ? 'settings.maintenance_on' : 'settings.maintenance_off', 'settings', 'maintenance', data.enabled ? `Activó el modo mantenimiento${data.message ? `: «${data.message.slice(0, 120)}»` : ''}` : 'Desactivó el modo mantenimiento')
  } else {
    await audit(event, 'settings.maintenance_edit', 'settings', 'maintenance', 'Cambió el mensaje de mantenimiento')
  }
  return data
})
