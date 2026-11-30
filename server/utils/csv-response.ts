import type { H3Event } from 'h3'

/** Responde un archivo CSV para Excel (separado por «;», con BOM UTF-8 y protección contra fórmulas). */
export function sendCsv(event: H3Event, filename: string, header: string[], data: unknown[][]) {
  const safe = filename.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.-]+/g, '-')
  setHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
  setHeader(event, 'Content-Disposition', `attachment; filename="${safe}"`)
  setHeader(event, 'Cache-Control', 'no-store')
  return toCsv([header, ...data])
}
