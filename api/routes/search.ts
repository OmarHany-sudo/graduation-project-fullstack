// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, authedQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { searchHistory } from "@db/schema";
import { eq, sql, desc } from "drizzle-orm";

export const searchRouter = createRouter({
  log: publicQuery
    .input(
      z.object({
        searchType: z.enum(["vehicle", "problem", "part", "store"]),
        query: z.string().min(1),
        results: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const userId = ctx.user?.id;

      const result = await db
        .insert(searchHistory)
        .values({
          userId: userId ?? null,
          searchType: input.searchType,
          query: input.query,
          results: input.results ?? 0,
        })
        .$returningId();

      return db
        .select()
        .from(searchHistory)
        .where(eq(searchHistory.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  history: authedQuery
    .input(z.object({ limit: z.number().min(1).max(50).default(20) }).optional())
    .query(async ({ ctx, input }) => {
      const db = getDb();
      return db
        .select()
        .from(searchHistory)
        .where(eq(searchHistory.userId, ctx.user.id))
        .orderBy(desc(searchHistory.createdAt))
        .limit(input?.limit ?? 20);
    }),

  trending: publicQuery.query(async () => {
    const db = getDb();
    const results = await db
      .select({
        query: searchHistory.query,
        count: sql<number>`count(*)`,
      })
      .from(searchHistory)
      .groupBy(searchHistory.query)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    return results;
  }),

  clearHistory: authedQuery.mutation(async ({ ctx }) => {
    const db = getDb();
    await db
      .delete(searchHistory)
      .where(eq(searchHistory.userId, ctx.user.id));
    return { success: true };
  }),
});
