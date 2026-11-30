import { aliasSchema, emailSchema } from './validation'

/**
 * Importar cuentas desde Excel o CSV: busca las columnas de correo y alias (por su título o, si no hay
 * títulos, la primera columna con correos y la siguiente), valida cada fila y avisa los errores.
 * El alias es el nombre visible en la plataforma: nunca debe ser el nombre completo de un menor.
 */
export type ImportRow = { line: number; email: string; alias: string; error: string | null }

const EMAIL_HEADERS = ['correo', 'email', 'e-mail', 'mail', 'correo electronico']
const ALIAS_HEADERS = ['alias', 'apodo', 'usuario', 'nombre de usuario', 'nickname', 'nick']

const norm = (v: unknown) =>
  String(v ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase()

export function rowsToAccounts(rows: unknown[][]): ImportRow[] {
  const clean = rows.filter((r) => r.some((c) => String(c ?? '').trim()))
  if (!clean.length) return []
  const head = clean[0]!.map(norm)
  let emailCol = head.findIndex((h) => EMAIL_HEADERS.includes(h))
  let aliasCol = head.findIndex((h) => ALIAS_HEADERS.includes(h))
  const hasHeader = emailCol >= 0
  if (!hasHeader) {
    emailCol = clean[0]!.findIndex((c) => /@/.test(String(c ?? '')))
    if (emailCol < 0) emailCol = 0
    aliasCol = emailCol + 1
  } else if (aliasCol < 0) {
    aliasCol = emailCol === 0 ? 1 : 0
  }
  const seen = new Set<string>()
  return clean.slice(hasHeader ? 1 : 0).map((r, i) => {
    const line = i + (hasHeader ? 2 : 1)
    const email = String(r[emailCol] ?? '').trim()
    const alias = String(r[aliasCol] ?? '').trim()
    const e = emailSchema.safeParse(email)
    const a = aliasSchema.safeParse(alias)
    let error: string | null = null
    if (!e.success) error = e.error.issues[0]?.message ?? 'Correo inválido.'
    else if (!a.success) error = a.error.issues[0]?.message ?? 'Alias inválido.'
    else if (seen.has(e.data)) error = 'Correo repetido en el archivo.'
    if (e.success) seen.add(e.data)
    return { line, email: e.success ? e.data : email, alias: a.success ? a.data : alias, error }
  })
}

/** Lee un CSV sencillo (separado por «;», «,» o tabulador; admite comillas). */
export function parseCsv(text: string): string[][] {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/)
  const first = lines.find((l) => l.trim()) ?? ''
  const sep = [';', '\t', ','].sort((a, b) => first.split(b).length - first.split(a).length)[0]!
  return lines.map((line) => {
    const out: string[] = []
    let cur = ''
    let quoted = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]!
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"'
          i++
        } else if (ch === '"') quoted = false
        else cur += ch
      } else if (ch === '"') quoted = true
      else if (ch === sep) {
        out.push(cur)
        cur = ''
      } else cur += ch
    }
    out.push(cur)
    return out
  })
}
