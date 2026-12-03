/**
 * Estudiantes DEMO para probar el ranking (solo desarrollo). Uso: npm run db:seed:demo
 * - Alias con prefijo "Demo_" y correos @example.com: no son personas reales.
 * - No pueden iniciar sesión: su uid no existe en Firebase (marcador «demo-sin-acceso-…»).
 * - Sus puntos NO se escriben a mano: se simulan lecciones y retos, y el motor calcula todo.
 * Idempotente y determinista (mismo resultado en cada ejecución).
 */
import 'dotenv/config'
import { and, eq, inArray, like } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import { ulid } from 'ulid'
import * as s from '../schema'
import { syncGamification } from '../../services/gamification'
import { CONSENT_VERSION } from '../../../shared/utils/validation'

if (process.env.NODE_ENV === 'production') throw new Error('Este seed es solo para desarrollo.')

// Generador pseudoaleatorio con semilla (reproducible).
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

const DEMO = [
  { alias: 'Demo_Colibri', city: '05001', school: true, vis: 'public' },
  { alias: 'Demo_Jaguar', city: '05001', school: true, vis: 'public' },
  { alias: 'Demo_Condor', city: '05001', school: true, vis: 'public' },
  { alias: 'Demo_Tucan', city: '05001', school: true, vis: 'school' },
  { alias: 'Demo_Rana', city: '05001', school: true, vis: 'public' },
  { alias: 'Demo_Danta', city: '05001', school: true, vis: 'school' },
  { alias: 'Demo_Oso', city: '05001', school: false, vis: 'private' },
  { alias: 'Demo_Guacamaya', city: '11001', school: false, vis: 'public' },
  { alias: 'Demo_Chiguiro', city: '11001', school: false, vis: 'public' },
  { alias: 'Demo_Mariposa', city: '11001', school: false, vis: 'public' },
  { alias: 'Demo_Delfin', city: '11001', school: false, vis: 'private' },
  { alias: 'Demo_Tortuga', city: '76001', school: false, vis: 'public' },
  { alias: 'Demo_Iguana', city: '76001', school: false, vis: 'public' },
  { alias: 'Demo_Gallito', city: '76001', school: false, vis: 'public' },
] as const

async function main() {
  const pool = mysql.createPool({ uri: process.env.NUXT_DATABASE_URL!, timezone: 'Z' })
  const db = drizzle(pool, { schema: s, mode: 'default' })
  const rand = rng(2026)

  const [student] = await db.select({ id: s.roles.id }).from(s.roles).where(eq(s.roles.code, 'student'))
  const [grade] = await db.select({ id: s.grades.id }).from(s.grades).where(eq(s.grades.number, 5))
  const [avatarList, munis] = await Promise.all([
    db.select({ id: s.avatars.id }).from(s.avatars),
    db.select({ id: s.municipalities.id, code: s.municipalities.daneCode }).from(s.municipalities).where(inArray(s.municipalities.daneCode, ['05001', '11001', '76001'])),
  ])
  // Colegio compartido en Medellín (para probar el ranking por colegio).
  const [school] = await db.select({ id: s.schools.id }).from(s.schools).where(like(s.schools.normalizedName, '%fe y alegria jose maria velaz%')).limit(1)

  // Lecciones y retos disponibles, en orden.
  const lessonRows = await db
    .select({ id: s.lessons.id, moduleId: s.lessons.moduleId, courseId: s.modules.courseId })
    .from(s.lessons)
    .innerJoin(s.modules, eq(s.modules.id, s.lessons.moduleId))
    .orderBy(s.modules.courseId, s.modules.position, s.lessons.position)
  const quizzes = await db.select().from(s.assessments).where(eq(s.assessments.type, 'module_quiz'))

  const now = Date.now()
  for (const [i, d] of DEMO.entries()) {
    const email = `demo.ranking${String(i + 1).padStart(2, '0')}@example.com`
    let [u] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, email))
    if (!u) {
      const [res] = await db
        .insert(s.users)
        .values({ publicId: ulid(), email, firebaseUid: `demo-sin-acceso-${i + 1}`, status: 'active', emailVerifiedAt: new Date() })
        .$returningId()
      u = { id: res!.id }
      await db.insert(s.userRoles).values({ userId: u.id, roleId: student!.id })
      await db.insert(s.profiles).values({ userId: u.id, alias: d.alias })
    }
    const municipalityId = munis.find((m) => m.code === d.city)!.id
    await db
      .update(s.profiles)
      .set({
        gradeId: grade!.id,
        avatarId: avatarList[i % avatarList.length]!.id,
        municipalityId,
        schoolId: d.school ? school?.id ?? null : null,
        rankingVisibility: d.vis,
        onboardingCompletedAt: new Date(),
      })
      .where(eq(s.profiles.userId, u.id))
    const [hasConsent] = await db.select({ id: s.consents.id }).from(s.consents).where(and(eq(s.consents.userId, u.id), eq(s.consents.type, 'ranking_public')))
    if (d.vis !== 'private' && !hasConsent) {
      await db.insert(s.consents).values({ userId: u.id, type: 'ranking_public', version: CONSENT_VERSION, grantedAt: new Date() })
    }

    // Simular estudio: N lecciones en orden, repartidas en los últimos ~45 días.
    const n = 3 + Math.floor(rand() * (lessonRows.length - 3))
    const chosen = lessonRows.slice(0, n)
    const daysBack = 45
    for (const [k, l] of chosen.entries()) {
      const at = new Date(now - (daysBack - Math.floor((k / n) * daysBack)) * 86_400_000 + Math.floor(rand() * 8) * 3_600_000)
      await db.insert(s.enrollments).values({ userId: u.id, courseId: l.courseId, startedAt: at, lastActivityAt: at, lastLessonId: l.id }).onDuplicateKeyUpdate({ set: { lastLessonId: l.id } })
      await db.insert(s.lessonProgress).values({ userId: u.id, lessonId: l.id, status: 'completed', startedAt: at, completedAt: at }).onDuplicateKeyUpdate({ set: { status: 'completed' } })
    }
    // Retos de los módulos cuyas lecciones completó (una vez).
    const doneModules = new Set(chosen.map((l) => l.moduleId))
    // Respuestas por pregunta del intento (para el dominio por competencia); cada estudiante tiene su propio nivel.
    const nivel = 0.35 + rand() * 0.55
    const demoAnswers = async (attemptId: number, assessmentId: number, at: Date) => {
      const [has] = await db.select({ id: s.attemptAnswers.id }).from(s.attemptAnswers).where(eq(s.attemptAnswers.attemptId, attemptId)).limit(1)
      if (has) return
      const qs = await db.select({ id: s.assessmentQuestions.questionId }).from(s.assessmentQuestions).where(eq(s.assessmentQuestions.assessmentId, assessmentId))
      if (!qs.length) return
      await db.insert(s.attemptAnswers).values(
        qs.map((q) => {
          const ok = rand() < nivel
          return { attemptId, questionId: q.id, responseJson: { demo: true }, isCorrect: ok, pointsAwarded: ok ? 1 : 0, answeredAt: at }
        }),
      )
    }
    for (const quiz of quizzes.filter((q) => q.moduleId && doneModules.has(q.moduleId))) {
      const [exists] = await db
        .select({ id: s.assessmentAttempts.id, at: s.assessmentAttempts.submittedAt })
        .from(s.assessmentAttempts)
        .where(and(eq(s.assessmentAttempts.userId, u.id), eq(s.assessmentAttempts.assessmentId, quiz.id)))
      if (exists) {
        await demoAnswers(exists.id, quiz.id, exists.at ?? new Date())
        continue
      }
      const lastLesson = chosen.filter((l) => l.moduleId === quiz.moduleId).at(-1)!
      const [lp] = await db.select({ at: s.lessonProgress.completedAt }).from(s.lessonProgress).where(and(eq(s.lessonProgress.userId, u.id), eq(s.lessonProgress.lessonId, lastLesson.id)))
      const score = 2 + Math.floor(rand() * 3) // 2..4 de 4
      const at = new Date((lp?.at ?? new Date()).getTime() + 3_600_000)
      const [res] = await db.insert(s.assessmentAttempts).values({
        publicId: ulid(), userId: u.id, assessmentId: quiz.id, status: 'submitted', startedAt: at, submittedAt: at,
        score, maxScore: 4, passed: score / 4 >= quiz.passingScorePct / 100, scoringVersion: 'demo',
      }).$returningId()
      await demoAnswers(res!.id, quiz.id, at)
    }
    await syncGamification(db, u.id)
  }
  console.log(`✓ ${DEMO.length} estudiantes demo listos (Medellín: 7, Bogotá: 4, Cali: 3; 2 privados, 2 solo-colegio)`)
  await pool.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
