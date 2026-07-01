// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { problems, problemPartMapping, spareParts, categories } from "@db/schema";
import { eq, sql, inArray } from "drizzle-orm";

export const problemRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(problems).orderBy(problems.name);
  }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const found = await db
        .select()
        .from(problems)
        .where(eq(problems.id, input.id))
        .limit(1);

      if (found.length === 0) return null;

      const problem = found[0];

      // Get mapped parts
      const mappings = await db
        .select()
        .from(problemPartMapping)
        .where(eq(problemPartMapping.problemId, input.id));

      const partIds = mappings.map((m) => m.partId);
      const partsList = partIds.length > 0
        ? await db
            .select({
              id: spareParts.id,
              name: spareParts.name,
              partNumber: spareParts.partNumber,
              categoryId: spareParts.categoryId,
              price: spareParts.price,
              description: spareParts.description,
            })
            .from(spareParts)
            .where(inArray(spareParts.id, partIds))
        : [];

      const catIds = [...new Set(partsList.map((p) => p.categoryId))];
      const cats = catIds.length > 0
        ? await db.select().from(categories).where(inArray(categories.id, catIds))
        : [];

      const partsWithCategory = partsList.map((p) => ({
        ...p,
        category: cats.find((c) => c.id === p.categoryId) ?? null,
      }));

      return {
        ...problem,
        parts: partsWithCategory,
        mappings: mappings.map((m) => ({
          ...m,
          part: partsWithCategory.find((p) => p.id === m.partId),
        })),
      };
    }),

  getParts: publicQuery
    .input(z.object({ problemId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const mappings = await db
        .select()
        .from(problemPartMapping)
        .where(eq(problemPartMapping.problemId, input.problemId));

      const partIds = mappings.map((m) => m.partId);
      if (partIds.length === 0) return [];

      const partsList = await db
        .select()
        .from(spareParts)
        .where(inArray(spareParts.id, partIds));

      const catIds = [...new Set(partsList.map((p) => p.categoryId))];
      const cats = catIds.length > 0
        ? await db.select().from(categories).where(inArray(categories.id, catIds))
        : [];

      return partsList.map((p) => ({
        ...p,
        category: cats.find((c) => c.id === p.categoryId) ?? null,
      }));
    }),

  create: adminQuery
    .input(
      z.object({
        name: z.string().min(1).max(255),
        description: z.string().optional(),
        symptoms: z.array(z.string()).optional(),
        severity: z.enum(["low", "medium", "high", "critical"]).default("medium"),
        affectedSystems: z.array(z.string()).optional(),
        estimatedCost: z.string().max(100).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(problems).values(input).$returningId();
      return db
        .select()
        .from(problems)
        .where(eq(problems.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
        symptoms: z.array(z.string()).optional(),
        severity: z.enum(["low", "medium", "high", "critical"]).optional(),
        affectedSystems: z.array(z.string()).optional(),
        estimatedCost: z.string().max(100).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(problems).set(data).where(eq(problems.id, id));
      return db
        .select()
        .from(problems)
        .where(eq(problems.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      // Delete mappings first
      await db
        .delete(problemPartMapping)
        .where(eq(problemPartMapping.problemId, input.id));
      await db.delete(problems).where(eq(problems.id, input.id));
      return { success: true };
    }),

  mapPart: adminQuery
    .input(
      z.object({
        problemId: z.number(),
        partId: z.number(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(problemPartMapping).values(input).$returningId();
      return db
        .select()
        .from(problemPartMapping)
        .where(eq(problemPartMapping.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  unmapPart: adminQuery
    .input(z.object({ mappingId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .delete(problemPartMapping)
        .where(eq(problemPartMapping.id, input.mappingId));
      return { success: true };
    }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const total = await db
      .select({ count: sql<number>`count(*)` })
      .from(problems);
    const bySeverity = await db
      .select({
        severity: problems.severity,
        count: sql<number>`count(*)`,
      })
      .from(problems)
      .groupBy(problems.severity);
    return {
      total: total[0].count,
      bySeverity,
    };
  }),
});
