import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { classGroupAssignments, courses } from "../../../../database/schema";

/** POST /api/teacher/groups/:id/assignments — asigna un curso al grupo (fecha límite opcional). */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event);
  const data = await readValidated(
    event,
    z.object({
      courseSlug: z.string().min(1).max(120),
      dueDate: z.string().date("Fecha inválida.").nullable().optional(),
    }),
  );
  if (data.dueDate && data.dueDate < colombiaDate())
    throw createError({
      statusCode: 400,
      statusMessage: "La fecha límite no puede estar en el pasado.",
    });
  const db = useDb();
  // El docente solo puede asignar cursos que puede ver (los personalizados son de un colegio o grado).
  const [course] = await db
    .select({ id: courses.id, title: courses.title })
    .from(courses)
    .where(
      and(
        eq(courses.slug, data.courseSlug),
        eq(courses.status, "published"),
        visibleTo("course_id", courses.id, await viewerFor(event)),
      ),
    );
  if (!course)
    throw createError({
      statusCode: 404,
      statusMessage: "Curso no encontrado.",
    });
  await db
    .insert(classGroupAssignments)
    .values({
      groupId: group.id,
      courseId: course.id,
      dueDate: data.dueDate ?? null,
    })
    .onDuplicateKeyUpdate({ set: { dueDate: data.dueDate ?? null } });
  const due = data.dueDate ? ` Fecha límite: ${data.dueDate}.` : "";
  await notifyGroupMembers(group.id, {
    title: "Nuevo curso asignado",
    body: `Tu docente asignó «${course.title}» en ${group.name}.${due}`,
    link: `/cursos/${data.courseSlug}`,
  });
  return { ok: true };
});
