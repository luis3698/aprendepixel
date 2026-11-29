import { sql } from 'drizzle-orm'
import { char, check, datetime, index, mysqlEnum, mysqlTable, tinyint, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'

/**
 * Dominio: fuentes de datos y catálogos de referencia
 * (geografía DIVIPOLA, niveles, grados y áreas Saber 11).
 */

/** Trazabilidad: de dónde viene cada dato oficial (DANE, MEN, ICFES). */
export const dataSources = mysqlTable(
  'data_sources',
  {
    id: id(),
    code: varchar('code', { length: 50 }).notNull(),
    name: varchar('name', { length: 200 }).notNull(),
    url: varchar('url', { length: 500 }),
    license: varchar('license', { length: 200 }),
    version: varchar('version', { length: 50 }),
    retrievedAt: datetime('retrieved_at', { mode: 'date', fsp: 3 }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_data_sources_code').on(t.code)],
)

/** Departamentos de Colombia (código DANE de 2 dígitos). */
export const departments = mysqlTable(
  'departments',
  {
    id: id(),
    daneCode: char('dane_code', { length: 2 }).notNull(),
    name: varchar('name', { length: 100 }).notNull(),
    sourceId: fk('source_id').references(() => dataSources.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_departments_dane_code').on(t.daneCode), index('idx_departments_name').on(t.name)],
)

/** Municipios (código DANE de 5 dígitos: 2 del departamento + 3 del municipio). */
export const municipalities = mysqlTable(
  'municipalities',
  {
    id: id(),
    daneCode: char('dane_code', { length: 5 }).notNull(),
    departmentId: fk('department_id')
      .notNull()
      .references(() => departments.id, { onDelete: 'restrict' }),
    name: varchar('name', { length: 120 }).notNull(),
    /** Tipo según DIVIPOLA: municipio, isla o área no municipalizada. */
    kind: mysqlEnum('kind', ['municipio', 'isla', 'area_no_municipalizada']).notNull().default('municipio'),
    sourceId: fk('source_id').references(() => dataSources.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_municipalities_dane_code').on(t.daneCode),
    index('idx_municipalities_department_name').on(t.departmentId, t.name),
  ],
)

/** Niveles educativos: primaria, secundaria, media. */
export const educationLevels = mysqlTable(
  'education_levels',
  {
    id: id(),
    code: varchar('code', { length: 30 }).notNull(),
    name: varchar('name', { length: 60 }).notNull(),
    sortOrder: tinyint('sort_order', { unsigned: true }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_education_levels_code').on(t.code)],
)

/** Grados 1.º a 11.º, cada uno asociado a un nivel. */
export const grades = mysqlTable(
  'grades',
  {
    id: id(),
    number: tinyint('number', { unsigned: true }).notNull(),
    name: varchar('name', { length: 30 }).notNull(),
    educationLevelId: fk('education_level_id')
      .notNull()
      .references(() => educationLevels.id, { onDelete: 'restrict' }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex('uq_grades_number').on(t.number),
    check('chk_grades_number', sql`${t.number} BETWEEN 1 AND 11`),
  ],
)

/** Las 5 áreas de Saber 11, con nombres amigables según la edad. */
export const subjectAreas = mysqlTable(
  'subject_areas',
  {
    id: id(),
    code: varchar('code', { length: 30 }).notNull(),
    nameKids: varchar('name_kids', { length: 80 }).notNull(),
    nameTeen: varchar('name_teen', { length: 80 }).notNull(),
    icfesTestCode: varchar('icfes_test_code', { length: 30 }).notNull(),
    color: char('color', { length: 7 }).notNull(),
    sortOrder: tinyint('sort_order', { unsigned: true }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_subject_areas_code').on(t.code)],
)
