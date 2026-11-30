import { char, customType, datetime, foreignKey, index, int, json, mysqlEnum, mysqlTable, smallint, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { fk, id, timestamps } from './_columns'
import { courses } from './catalog'
import { users } from './identity'

/**
 * Dominio: diseño de certificados.
 * - certificate_assets: imágenes subidas por la administración (firmas, logos, sellos), guardadas en la base de datos.
 * - certificate_templates: diseños del lienzo (elementos de texto, imagen y forma) en JSON validado.
 * - course_certificate_templates: qué plantilla usa cada curso (los cursos sin plantilla usan el diseño por defecto).
 */
const dt = (name: string) => datetime(name, { mode: 'date', fsp: 3 })
const mediumBlob = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'mediumblob' })

export const certificateAssets = mysqlTable(
  'certificate_assets',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    kind: mysqlEnum('kind', ['signature', 'logo', 'image']).notNull(),
    mime: mysqlEnum('mime', ['image/png', 'image/jpeg']).notNull(),
    width: smallint('width', { unsigned: true }).notNull(),
    height: smallint('height', { unsigned: true }).notNull(),
    size: int('size', { unsigned: true }).notNull(),
    data: mediumBlob('data').notNull(),
    createdByUserId: fk('created_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_certificate_assets_public_id').on(t.publicId)],
)

export const certificateTemplates = mysqlTable(
  'certificate_templates',
  {
    id: id(),
    publicId: char('public_id', { length: 26 }).notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    design: json('design').notNull(),
    updatedByUserId: fk('updated_by_user_id').references(() => users.id, { onDelete: 'set null' }),
    archivedAt: dt('archived_at'),
    ...timestamps,
  },
  (t) => [uniqueIndex('uq_certificate_templates_public_id').on(t.publicId)],
)

export const courseCertificateTemplates = mysqlTable(
  'course_certificate_templates',
  {
    courseId: fk('course_id')
      .notNull()
      .primaryKey()
      .references(() => courses.id, { onDelete: 'cascade' }),
    templateId: fk('template_id').notNull(),
    ...timestamps,
  },
  (t) => [
    index('idx_course_certificate_templates_template').on(t.templateId),
    // Nombre explícito: el automático supera los 64 caracteres que permite MySQL.
    foreignKey({ name: 'fk_course_cert_templates_template', columns: [t.templateId], foreignColumns: [certificateTemplates.id] }).onDelete('cascade'),
  ],
)
