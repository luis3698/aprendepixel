import { and, eq, inArray, isNull } from "drizzle-orm";
import { z } from "zod";
import {
  assessments,
  classGroupTestAssignments,
} from "../../../../database/schema";

/** POST /api/teacher/groups/:id/tests — asigna un simulacro o diagnóstico al grupo (fecha límite opcional). */
export default defineEventHandler(async (event) => {
  const { group } = await getOwnedGroup(event);
  const data = await readValidated(
    event,
    z.object({
      testKey: z.string().min(1).max(60),
      dueDate: z.string().date("Fecha inválida.").nullable().optional(),
    }),
  );
  if (data.dueDate && data.dueDate < colombiaDate())
    throw createError({
      statusCode: 400,
      statusMessage: "La fecha límite no puede estar en el pasado.",
    });
  const db = useDb();
  const [test] = await db
    .select({
      id: assessments.id,
      title: assessments.title,
      type: assessments.type,
    })
    .from(assessments)
    .where(
      and(
        eq(assessments.key, data.testKey),
        isNull(assessments.courseId),
        inArray(assessments.type, ["diagnostic", "mock_exam"]),
        eq(assessments.isPublished, true),
        visibleTo("assessment_id", assessments.id, await viewerFor(event)),
      ),
    );
  if (!test)
    throw createError({
      statusCode: 404,
      statusMessage: "Prueba no encontrada.",
    });
  await db
    .insert(classGroupTestAssignments)
    .values({
      groupId: group.id,
      assessmentId: test.id,
      dueDate: data.dueDate ?? null,
    })
    .onDuplicateKeyUpdate({ set: { dueDate: data.dueDate ?? null } });
  const due = data.dueDate ? ` Fecha límite: ${data.dueDate}.` : "";
  await notifyGroupMembers(group.id, {
    title:
      test.type === "diagnostic"
        ? "Nuevo diagnóstico asignado"
        : "Nuevo simulacro asignado",
    body: `Tu docente asignó «${test.title}» en ${group.name}.${due}`,
    link: test.type === "diagnostic" ? "/diagnostico" : "/simulacros",
  });
  return { ok: true };
});
