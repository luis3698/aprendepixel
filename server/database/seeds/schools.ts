/**
 * Seed del catálogo de colegios (idempotente).
 * Fuente: MEN — Establecimientos educativos preescolar, básica y media (datos.gov.co cfw5-qzt5),
 * licencia CC BY-SA 4.0, año 2025. Solo se importan código DANE, nombre, municipio y sector
 * (no se importan rector ni dirección: minimización de datos).
 * Uso: npm run db:seed:schools  (requiere haber ejecutado npm run db:seed)
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'
import { normalizeName, toTitle } from '../../../shared/utils/text'

type Row = { codigo_dane: string; nombre_establecimiento: string; cod_dane_municipio: string; sector: string }

async function main() {
  const url = process.env.NUXT_DATABASE_URL
  if (!url) throw new Error('Falta NUXT_DATABASE_URL en .env')
  const pool = mysql.createPool({ uri: url, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })

  await db
    .insert(s.dataSources)
    .values({
      code: 'men-establecimientos',
      name: 'MEN - Establecimientos educativos preescolar, básica y media',
      url: 'https://www.datos.gov.co/d/cfw5-qzt5',
      license: 'CC BY-SA 4.0',
      version: '2025',
      retrievedAt: new Date(),
    })
    .onDuplicateKeyUpdate({ set: { version: sql`VALUES(version)`, retrievedAt: sql`VALUES(retrieved_at)` } })

  const munis = new Map((await db.select({ id: s.municipalities.id, code: s.municipalities.daneCode }).from(s.municipalities)).map((m) => [m.code, m.id]))
  const rows: Row[] = JSON.parse(readFileSync('data/men-establecimientos-2025.json', 'utf8'))

  const seen = new Set<string>()
  let skipped = 0
  const values = rows.flatMap((r) => {
    const municipalityId = munis.get(r.cod_dane_municipio.padStart(5, '0'))
    if (!municipalityId || seen.has(r.codigo_dane) || !r.nombre_establecimiento?.trim()) {
      skipped++
      return []
    }
    seen.add(r.codigo_dane)
    const name = toTitle(r.nombre_establecimiento.trim()).slice(0, 255)
    return [{
      officialCode: r.codigo_dane,
      name,
      normalizedName: normalizeName(name),
      municipalityId,
      sector: r.sector === 'OFICIAL' ? ('oficial' as const) : ('privado' as const),
      status: 'active' as const,
    }]
  })

  for (let i = 0; i < values.length; i += 1000) {
    await db
      .insert(s.schools)
      .values(values.slice(i, i + 1000))
      .onDuplicateKeyUpdate({
        set: {
          name: sql`VALUES(name)`,
          normalizedName: sql`VALUES(normalized_name)`,
          municipalityId: sql`VALUES(municipality_id)`,
          sector: sql`VALUES(sector)`,
        },
      })
  }
  console.log(`✓ Colegios: ${values.length} importados/actualizados, ${skipped} omitidos (duplicados o municipio desconocido)`)
  await pool.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
