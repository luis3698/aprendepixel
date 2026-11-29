/**
 * Utilidades CSV para exportar a Excel en español.
 * - Separador ";" (Excel en configuración regional de Colombia usa coma decimal).
 * - BOM UTF-8 para que Excel muestre bien las tildes.
 * - Neutraliza celdas que empiezan por = + - @ (inyección de fórmulas).
 */
export function csvCell(value: unknown): string {
  if (value === null || value === undefined) return ''
  let text = String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return /[";\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

export function toCsv(rows: unknown[][]): string {
  return '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n') + '\r\n'
}
