import { sql } from 'drizzle-orm'

/** GET /api/notes — todos los apuntes de la persona, con su curso y lección (para el cuaderno). */
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const notes = await rows<{ course_slug: string; course_title: string; area: string; lesson_key: string; lesson_title: string; body: string; highlights: unknown; updated_at: string }>(sql`
    SELECT c.slug AS course_slug, c.title AS course_title, a.name_teen AS area, l.\`key\` AS lesson_key, l.title AS lesson_title,
           n.body, n.highlights, n.updated_at
    FROM lesson_notes n
    JOIN lessons l ON l.id = n.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
    JOIN subject_areas a ON a.id = c.area_id
    WHERE n.user_id = ${user.id}
    ORDER BY n.updated_at DESC`)
  return { notes: notes.map((n) => ({ ...n, highlights: typeof n.highlights === 'string' ? JSON.parse(n.highlights) : n.highlights })) }
})
