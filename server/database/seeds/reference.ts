/**
 * Seed de catálogos de referencia (idempotente: se puede ejecutar varias veces).
 * Uso: npm run db:seed
 *
 * Carga: fuentes de datos, niveles, grados 1–11, las 5 áreas Saber 11,
 * departamentos y municipios (DIVIPOLA, DANE — CC BY-SA 4.0).
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as s from '../schema'

type DivipolaRow = { cod_dpto: string; dpto: string; cod_mpio: string; nom_mpio: string; tipo_municipio: string }

import { toTitle } from '../../../shared/utils/text'
import { BADGES, POINT_RULES } from '../../../shared/utils/gamification'

const KIND: Record<string, 'municipio' | 'isla' | 'area_no_municipalizada'> = {
  Municipio: 'municipio',
  Isla: 'isla',
  'Área no municipalizada': 'area_no_municipalizada',
}

async function main() {
  const url = process.env.NUXT_DATABASE_URL
  if (!url) throw new Error('Falta NUXT_DATABASE_URL en .env')
  const pool = mysql.createPool({ uri: url, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const upd = (cols: string[]) => Object.fromEntries(cols.map((c) => [c, sql.raw(`VALUES(\`${c}\`)`)]))

  await db.transaction(async (tx) => {
    // 1. Fuentes
    await tx
      .insert(s.dataSources)
      .values([
        {
          code: 'divipola',
          name: 'DIVIPOLA - Códigos municipios (DANE)',
          url: 'https://www.datos.gov.co/d/gdxc-w37w',
          license: 'CC BY-SA 4.0',
          version: '2025-01',
          retrievedAt: new Date(),
        },
        {
          code: 'icfes-saber11',
          name: 'ICFES - Examen Saber 11',
          url: 'https://www.icfes.gov.co/evaluaciones-icfes/saber-11/',
          license: 'Consulta pública (no se republica contenido)',
          version: '2026',
        },
      ])
      .onDuplicateKeyUpdate({ set: upd(['name', 'url', 'license', 'version']) })
    const [divipola] = await tx.select().from(s.dataSources).where(sql`code = 'divipola'`)

    // 2. Niveles y grados
    await tx
      .insert(s.educationLevels)
      .values([
        { code: 'primaria', name: 'Primaria', sortOrder: 1 },
        { code: 'secundaria', name: 'Secundaria', sortOrder: 2 },
        { code: 'media', name: 'Media', sortOrder: 3 },
      ])
      .onDuplicateKeyUpdate({ set: upd(['name', 'sort_order']) })
    const levels = Object.fromEntries((await tx.select().from(s.educationLevels)).map((l) => [l.code, l.id]))
    const levelFor = (n: number) => (n <= 5 ? levels.primaria! : n <= 9 ? levels.secundaria! : levels.media!)
    await tx
      .insert(s.grades)
      .values(Array.from({ length: 11 }, (_, i) => ({ number: i + 1, name: `${i + 1}.º`, educationLevelId: levelFor(i + 1) })))
      .onDuplicateKeyUpdate({ set: upd(['name', 'education_level_id']) })

    // 3. Áreas Saber 11
    await tx
      .insert(s.subjectAreas)
      .values([
        { code: 'lectura', nameKids: 'Lectura', nameTeen: 'Lectura Crítica', icfesTestCode: 'LECTURA_CRITICA', color: '#f9a8d4', sortOrder: 1 },
        { code: 'matematicas', nameKids: 'Pensamiento matemático', nameTeen: 'Matemáticas', icfesTestCode: 'MATEMATICAS', color: '#7dd3fc', sortOrder: 2 },
        { code: 'sociales', nameKids: 'Sociedad', nameTeen: 'Sociales y Ciudadanas', icfesTestCode: 'SOCIALES_CIUDADANAS', color: '#fcd34d', sortOrder: 3 },
        { code: 'ciencias', nameKids: 'Ciencias', nameTeen: 'Ciencias Naturales', icfesTestCode: 'CIENCIAS_NATURALES', color: '#86efac', sortOrder: 4 },
        { code: 'ingles', nameKids: 'Inglés', nameTeen: 'Inglés', icfesTestCode: 'INGLES', color: '#c4b5fd', sortOrder: 5 },
      ])
      .onDuplicateKeyUpdate({ set: upd(['name_kids', 'name_teen', 'icfes_test_code', 'color', 'sort_order']) })

    // 3b. Roles y avatares base
    await tx
      .insert(s.roles)
      .values([
        { code: 'student', name: 'Estudiante' },
        { code: 'teacher', name: 'Docente' },
        { code: 'guardian', name: 'Acudiente' },
        { code: 'editor', name: 'Editor de contenido' },
        { code: 'admin', name: 'Administrador' },
      ])
      .onDuplicateKeyUpdate({ set: upd(['name']) })
    await tx
      .insert(s.avatars)
      .values([
        { code: 'pixi', name: 'Pixi', isDefault: true },
        { code: 'gato-astronauta', name: 'Gato astronauta', isDefault: false },
        { code: 'robot-lector', name: 'Robot lector', isDefault: false },
        { code: 'colibri', name: 'Colibrí', isDefault: false },
        { code: 'dragon-cafetero', name: 'Dragón cafetero', isDefault: false },
        { code: 'tortuga-sabia', name: 'Tortuga sabia', isDefault: false },
      ])
      .onDuplicateKeyUpdate({ set: upd(['name', 'is_default']) })

    // 3c. Reglas de motivación publicadas (desde shared/utils/gamification.ts) y parámetros
    await tx
      .insert(s.pointRules)
      .values(POINT_RULES.map((r) => ({ code: r.code, description: r.description, points: r.points })))
      .onDuplicateKeyUpdate({ set: upd(['description', 'points']) })
    await tx
      .insert(s.badges)
      .values(BADGES.map((b) => ({ code: b.code, name: b.name, description: b.description, icon: b.icon })))
      .onDuplicateKeyUpdate({ set: upd(['name', 'description', 'icon']) })
    await tx
      .insert(s.appSettings)
      .values({ key: 'leaderboard_min_participants', value: '5', description: 'Mínimo de participantes para publicar un ranking (privacidad).' })
      .onDuplicateKeyUpdate({ set: upd(['description']) })

    // 4. DIVIPOLA
    const rows: DivipolaRow[] = JSON.parse(readFileSync('data/divipola-municipios.json', 'utf8'))
    const depts = new Map(rows.map((r) => [r.cod_dpto, r.dpto]))
    await tx
      .insert(s.departments)
      .values([...depts].map(([code, name]) => ({ daneCode: code, name: toTitle(name), sourceId: divipola!.id })))
      .onDuplicateKeyUpdate({ set: upd(['name', 'source_id']) })
    const deptIds = Object.fromEntries((await tx.select().from(s.departments)).map((d) => [d.daneCode, d.id]))

    const munis = rows.map((r) => ({
      daneCode: r.cod_mpio,
      departmentId: deptIds[r.cod_dpto]!,
      name: toTitle(r.nom_mpio),
      kind: KIND[r.tipo_municipio] ?? 'municipio',
      sourceId: divipola!.id,
    }))
    for (let i = 0; i < munis.length; i += 500) {
      await tx
        .insert(s.municipalities)
        .values(munis.slice(i, i + 500))
        .onDuplicateKeyUpdate({ set: upd(['department_id', 'name', 'kind', 'source_id']) })
    }
  })

  const [[counts]] = (await pool.query(
    `SELECT (SELECT COUNT(*) FROM departments) d, (SELECT COUNT(*) FROM municipalities) m,
            (SELECT COUNT(*) FROM grades) g, (SELECT COUNT(*) FROM subject_areas) a`,
  )) as any
  console.log(`✓ Seed OK: ${counts.d} departamentos, ${counts.m} municipios, ${counts.g} grados, ${counts.a} áreas`)
  await pool.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
