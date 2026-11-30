/** GET /api/admin/settings/maintenance — estado del modo mantenimiento. */
export default defineEventHandler(async (event) => {
  await requireRole(event, 'admin')
  return getMaintenance(true)
})
