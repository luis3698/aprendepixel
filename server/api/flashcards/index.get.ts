import { sql } from 'drizzle-orm'
import { z } from 'zod'
import { armarSesion, claveTarjeta } from '../../../shared/utils/flashcards'
import { colombiaDate } from '../../../shared/utils/gamification'
import { rows } from '../../utils/admin-stats'

type Fila = { term: string; normalized_term: string; definition_md: string; slug: string; title: string; box: number | null; due_date: string | null; mastered: number | null }

/**
 * GET /api/flashcards?curso=slug — sesión de tarjetas de memoria con los términos del glosario de los cursos
 * en los que está inscrito el estudiante (o de uno solo). Primero las que tocan hoy, luego nuevas.
 */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { curso } = z.object({ curso: z.string().max(120).optional() }).parse(getQuery(event))
  const hoy = colombiaDate()
  const filas = await rows<Fila>(sql`
    SELECT g.term, g.normalized_term, g.definition_md, c.slug, c.title,
      fp.box, DATE_FORMAT(fp.due_date, '%Y-%m-%d') AS due_date, fp.mastered_at IS NOT NULL AS mastered
    FROM enrollments e
    JOIN courses c ON c.id = e.course_id AND c.status = 'published'
    JOIN glossary_terms g ON g.course_id = c.id
    LEFT JOIN flashcard_progress fp ON fp.user_id = e.user_id AND fp.term_id = g.id
    WHERE e.user_id = ${user.id} ${curso ? sql`AND c.slug = ${curso}` : sql``}
    ORDER BY e.last_activity_at DESC, g.id`)

  const tarjeta = (f: Fila) => ({ key: claveTarjeta(f.slug, f.normalized_term), term: f.term, definitionHtml: renderMdInline(f.definition_md), course: f.title, box: f.box === null ? null : Number(f.box) })
  const vencidas = filas.filter((f) => f.box !== null && !Number(f.mastered) && f.due_date! <= hoy).sort((a, b) => a.due_date!.localeCompare(b.due_date!))
  const nuevas = filas.filter((f) => f.box === null)
  const cursos = [...new Map(filas.map((f) => [f.slug, f.title])).entries()].map(([slug, title]) => ({ slug, title }))

  return {
    sesion: armarSesion(vencidas, nuevas).map(tarjeta),
    stats: {
      total: filas.length,
      dominadas: filas.filter((f) => Number(f.mastered)).length,
      enRepaso: filas.filter((f) => f.box !== null && !Number(f.mastered)).length,
      paraHoy: vencidas.length,
      nuevas: nuevas.length,
    },
    cursos,
  }
})
