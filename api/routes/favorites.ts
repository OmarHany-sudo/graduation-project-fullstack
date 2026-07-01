// @ts-nocheck
import { z } from "zod";
import { createRouter, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { userFavorites, spareParts, categories } from "@db/schema";
import { eq, and, inArray } from "drizzle-orm";

export const favoriteRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const favs = await db
      .select({
        partId: userFavorites.partId,
      })
      .from(userFavorites)
      .where(eq(userFavorites.userId, ctx.user.id));

    const partIds = favs.map((f) => f.partId);
    if (partIds.length === 0) return [];

    const parts = await db
      .select()
      .from(spareParts)
      .where(inArray(spareParts.id, partIds));

    const catIds = [...new Set(parts.map((p) => p.categoryId))];
    const cats = catIds.length > 0
      ? await db.select().from(categories).where(inArray(categories.id, catIds))
      : [];

    return parts.map((p) => ({
      ...p,
      category: cats.find((c) => c.id === p.categoryId) ?? null,
    }));
  }),

  add: authedQuery
    .input(z.object({ partId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      // Check if already favorited
      const existing = await db
        .select()
        .from(userFavorites)
        .where(
          and(
            eq(userFavorites.userId, ctx.user.id),
            eq(userFavorites.partId, input.partId)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        return existing[0];
      }

      const result = await db
        .insert(userFavorites)
        .values({
          userId: ctx.user.id,
          partId: input.partId,
        })
        .$returningId();

      return db
        .select()
        .from(userFavorites)
        .where(eq(userFavorites.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  remove: authedQuery
    .input(z.object({ partId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      await db
        .delete(userFavorites)
        .where(
          and(
            eq(userFavorites.userId, ctx.user.id),
            eq(userFavorites.partId, input.partId)
          )
        );
      return { success: true };
    }),

  isFavorited: authedQuery
    .input(z.object({ partId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(userFavorites)
        .where(
          and(
            eq(userFavorites.userId, ctx.user.id),
            eq(userFavorites.partId, input.partId)
          )
        )
        .limit(1);
      return existing.length > 0;
    }),
});
