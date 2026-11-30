import { and, asc, desc, eq, isNotNull, isNull } from 'drizzle-orm'
import { courseCertificates, courseGrades, courses, enrollments, grades, profiles, subjectAreas } from '../database/schema'

/** Formato visible del código: AP-XXXX-XXX-XXX (se guarda sin guiones ni prefijo). */
export const formatCertificateCode = (code: string) => `AP-${code.slice(0, 4)}-${code.slice(4, 7)}-${code.slice(7, 10)}`
export const normalizeCertificateCode = (raw: string) => raw.toUpperCase().replace(/^AP-?/, '').replace(/[^A-Z0-9]/g, '')

/** Emite los certificados que falten para los cursos completados de la persona (idempotente). */
export async function issueMissingCertificates(userId: number) {
  const db = useDb()
  const pending = await db
    .select({ courseId: enrollments.courseId, completedAt: enrollments.completedAt })
    .from(enrollments)
    .leftJoin(courseCertificates, and(eq(courseCertificates.userId, enrollments.userId), eq(courseCertificates.courseId, enrollments.courseId)))
    .where(and(eq(enrollments.userId, userId), isNotNull(enrollments.completedAt), isNull(courseCertificates.id)))
  for (const p of pending) {
    // Reintenta si el código aleatorio ya existiera (muy improbable).
    for (let i = 0; i < 3; i++) {
      try {
        await db
          .insert(courseCertificates)
          .values({ code: generateCode(10), userId, courseId: p.courseId, completedAt: p.completedAt!, issuedAt: new Date() })
        break
      } catch (e) {
        const dup = String((e as { cause?: { code?: string } }).cause?.code ?? (e as { code?: string }).code ?? '')
        if (dup !== 'ER_DUP_ENTRY') throw e
        // Si el duplicado es por persona+curso (petición concurrente), ya está emitido.
        const [exists] = await db.select({ id: courseCertificates.id }).from(courseCertificates).where(and(eq(courseCertificates.userId, userId), eq(courseCertificates.courseId, p.courseId)))
        if (exists) break
      }
    }
  }
}

export async function listCertificates(userId: number) {
  await issueMissingCertificates(userId)
  const rows = await useDb()
    .select({ code: courseCertificates.code, issuedAt: courseCertificates.issuedAt, completedAt: courseCertificates.completedAt, slug: courses.slug, title: courses.title })
    .from(courseCertificates)
    .innerJoin(courses, eq(courses.id, courseCertificates.courseId))
    .where(eq(courseCertificates.userId, userId))
    .orderBy(desc(courseCertificates.completedAt))
  return rows.map((r) => ({ ...r, code: formatCertificateCode(r.code) }))
}

/** Datos públicos de un certificado (para verificarlo). Solo alias, nunca nombre ni correo. */
export async function getCertificate(rawCode: string) {
  const code = normalizeCertificateCode(rawCode)
  if (code.length !== 10) return null
  const db = useDb()
  const [row] = await db
    .select({
      code: courseCertificates.code,
      completedAt: courseCertificates.completedAt,
      issuedAt: courseCertificates.issuedAt,
      alias: profiles.alias,
      courseId: courses.id,
      slug: courses.slug,
      title: courses.title,
      estimatedMinutes: courses.estimatedMinutes,
      isDemo: courses.isDemo,
      area: subjectAreas.nameTeen,
      areaColor: subjectAreas.color,
    })
    .from(courseCertificates)
    .innerJoin(courses, eq(courses.id, courseCertificates.courseId))
    .innerJoin(subjectAreas, eq(subjectAreas.id, courses.areaId))
    .innerJoin(profiles, eq(profiles.userId, courseCertificates.userId))
    .where(eq(courseCertificates.code, code))
  if (!row) return null
  const gradeRows = await db
    .select({ number: grades.number })
    .from(courseGrades)
    .innerJoin(grades, eq(grades.id, courseGrades.gradeId))
    .where(eq(courseGrades.courseId, row.courseId))
    .orderBy(asc(grades.number))
  const { courseId, ...rest } = row
  // Diseño personalizado del curso (si la administración le asignó una plantilla).
  const design = await templateForCourse(courseId)
  return { ...rest, code: formatCertificateCode(row.code), grades: gradeRows.map((g) => g.number), design }
}
