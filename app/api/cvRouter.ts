import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { cvs } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const cvRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().query.cvs.findMany({
      orderBy: [desc(cvs.createdAt)],
    });
  }),

  getLatest: publicQuery.query(async () => {
    return getDb().query.cvs.findFirst({
      where: eq(cvs.isActive, true),
      orderBy: [desc(cvs.createdAt)],
    });
  }),

  create: publicQuery
    .input(
      z.object({
        title: z.string().min(1, "El título es requerido"),
        fileName: z.string().min(1, "El nombre del archivo es requerido"),
        fileType: z.string().default("application/pdf"),
        fileData: z.string().min(1, "El contenido del archivo es requerido"),
      }),
    )
    .mutation(async ({ input }) => {
      const [{ id }] = await getDb()
        .insert(cvs)
        .values({
          title: input.title,
          fileName: input.fileName,
          fileType: input.fileType,
          fileData: input.fileData,
          isActive: true,
        })
        .$returningId();

      return getDb().query.cvs.findFirst({
        where: eq(cvs.id, id),
      });
    }),

  delete: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(cvs).where(eq(cvs.id, input.id));
      return { success: true };
    }),

  setActive: publicQuery
    .input(z.object({ id: z.number(), isActive: z.boolean() }))
    .mutation(async ({ input }) => {
      await getDb()
        .update(cvs)
        .set({ isActive: input.isActive })
        .where(eq(cvs.id, input.id));

      return getDb().query.cvs.findFirst({
        where: eq(cvs.id, input.id),
      });
    }),
});
