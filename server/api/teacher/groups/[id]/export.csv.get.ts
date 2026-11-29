/**
 * GET /api/teacher/groups/:id/export.csv — avance del grupo en CSV para abrir en Excel.
 * Una fila por estudiante (solo alias), con el porcentaje y el estado de cada curso asignado.
 */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event)
  const report = await buildGroupReport(group)
  const date = (d: Date | string | null) => (d ? new Date(d).toLocaleDateString('es-CO', { timeZone: 'America/Bogota' }) : '')

  const header = ['Estudiante (alias)', 'Se unió', 'Última actividad', 'Avance general (%)']
  for (const a of report.assignments) header.push(`${a.title} (%)`, `${a.title} - completado`)
  for (const t of report.tests) header.push(`Prueba: ${t.title} (%)`, `Prueba: ${t.title} - entrega`)
  const rows: unknown[][] = [header]
  for (const m of report.members) {
    const row: unknown[] = [m.alias, date(m.joinedAt), date(m.lastActivityAt), m.overallPct ?? '']
    for (const p of m.progress) row.push(p.pct, p.completed ? 'Sí' : 'No')
    for (const t of m.tests) row.push(t.pct ?? '', t.pct === null ? 'Pendiente' : t.late ? `Tarde (${date(t.submittedAt)})` : date(t.submittedAt))
    rows.push(row)
  }
  rows.push([])
  rows.push(['Promedio del grupo', '', '', ''])
  const last = rows[rows.length - 1]!
  for (const a of report.assignments) last.push(a.avgPct, `${a.completedCount}/${report.members.length}`)
  for (const t of report.tests) last.push(t.avgPct ?? '', `${t.submittedCount}/${report.members.length}`)

  const slug = report.name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'grupo'
  setHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
  setHeader(event, 'Content-Disposition', `attachment; filename="avance-${slug}-${new Date().toISOString().slice(0, 10)}.csv"`)
  setHeader(event, 'Cache-Control', 'no-store')
  return toCsv(rows)
})
