// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { spareParts, categories, inventory, suppliers } from "@db/schema";
import { eq, and, sql, inArray, asc, desc } from "drizzle-orm";
import type { MySqlUpdateSetSource } from "drizzle-orm/mysql-core";

export const partRouter = createRouter({
  search: publicQuery
    .input(
      z.object({
        query: z.string().optional(),
        categoryId: z.number().optional(),
        makeId: z.number().optional(),
        modelId: z.number().optional(),
        year: z.number().optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100).default(20),
        sortBy: z.enum(["name", "price", "createdAt"]).default("name"),
        sortOrder: z.enum(["asc", "desc"]).default("asc"),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();
      const offset = (input.page - 1) * input.limit;

      const conditions = [];
      if (input.query) {
        conditions.push(
          sql`(${spareParts.name} LIKE ${`%${input.query}%`} OR ${spareParts.partNumber} LIKE ${`%${input.query}%`} OR ${spareParts.oemNumber} LIKE ${`%${input.query}%`})`
        );
      }
      if (input.categoryId) {
        conditions.push(eq(spareParts.categoryId, input.categoryId));
      }
      if (input.minPrice !== undefined) {
        conditions.push(sql`${spareParts.price} >= ${input.minPrice}`);
      }
      if (input.maxPrice !== undefined) {
        conditions.push(sql`${spareParts.price} <= ${input.maxPrice}`);
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(spareParts)
        .where(whereClause);

      const total = countResult[0].count;

      const sortField = input.sortBy === "price" ? spareParts.price : input.sortBy === "createdAt" ? spareParts.createdAt : spareParts.name;
      const orderBy = input.sortOrder === "desc" ? desc(sortField) : asc(sortField);

      const partsList = await db
        .select({
          id: spareParts.id,
          name: spareParts.name,
          partNumber: spareParts.partNumber,
          oemNumber: spareParts.oemNumber,
          categoryId: spareParts.categoryId,
          description: spareParts.description,
          price: spareParts.price,
          image: spareParts.image,
          isActive: spareParts.isActive,
          createdAt: spareParts.createdAt,
        })
        .from(spareParts)
        .where(whereClause)
        .orderBy(orderBy)
        .limit(input.limit)
        .offset(offset);

      const catIds = [...new Set(partsList.map((p) => p.categoryId))];
      const cats = catIds.length > 0
        ? await db.select().from(categories).where(inArray(categories.id, catIds))
        : [];

      const partsWithCategory = partsList.map((p) => ({
        ...p,
        category: cats.find((c) => c.id === p.categoryId) ?? null,
      }));

      return { parts: partsWithCategory, total, page: input.page, limit: input.limit };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const found = await db
        .select()
        .from(spareParts)
        .where(eq(spareParts.id, input.id))
        .limit(1);

      if (found.length === 0) return null;

      const part = found[0];

      const [cat] = await db
        .select()
        .from(categories)
        .where(eq(categories.id, part.categoryId))
        .limit(1);

      const inv = await db
        .select({
          id: inventory.id,
          quantity: inventory.quantity,
          price: inventory.price,
          supplierId: inventory.supplierId,
          supplierName: suppliers.name,
        })
        .from(inventory)
        .innerJoin(suppliers, eq(inventory.supplierId, suppliers.id))
        .where(eq(inventory.partId, input.id));

      return { ...part, category: cat ?? null, inventory: inv };
    }),

  listCategories: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(categories).orderBy(categories.name);
  }),

  listByCategory: publicQuery
    .input(z.object({ categoryId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(spareParts)
        .where(eq(spareParts.categoryId, input.categoryId))
        .orderBy(spareParts.name);
    }),

  getFeatured: publicQuery.query(async () => {
    const db = getDb();
    const parts = await db
      .select()
      .from(spareParts)
      .where(eq(spareParts.isActive, true))
      .orderBy(sql`RAND()`)
      .limit(8);

    const catIds = [...new Set(parts.map((p) => p.categoryId))];
    const cats = catIds.length > 0
      ? await db.select().from(categories).where(inArray(categories.id, catIds))
      : [];

    return parts.map((p) => ({
      ...p,
      category: cats.find((c) => c.id === p.categoryId) ?? null,
    }));
  }),

  create: adminQuery
    .input(
      z.object({
        name: z.string().min(1).max(255),
        partNumber: z.string().min(1).max(255),
        categoryId: z.number(),
        description: z.string().optional(),
        price: z.number().positive(),
        oemNumber: z.string().max(255).optional(),
        image: z.string().max(500).optional(),
        compatibility: z.array(z.number()).optional(),
        specifications: z.record(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(spareParts).values({
        name: input.name,
        partNumber: input.partNumber,
        categoryId: input.categoryId,
        description: input.description,
        price: String(input.price),
        oemNumber: input.oemNumber,
        image: input.image,
        compatibility: input.compatibility,
        specifications: input.specifications,
      }).$returningId();

      return db
        .select()
        .from(spareParts)
        .where(eq(spareParts.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        partNumber: z.string().min(1).max(255).optional(),
        categoryId: z.number().optional(),
        description: z.string().optional(),
        price: z.number().positive().optional(),
        oemNumber: z.string().max(255).optional(),
        image: z.string().max(500).optional(),
        isActive: z.boolean().optional(),
        compatibility: z.array(z.number()).optional(),
        specifications: z.record(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...rawData } = input;
      const data: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(rawData)) {
        if (value !== undefined) {
          if (key === "price") data[key] = String(value as number);
          else data[key] = value;
        }
      }

      await db.update(spareParts).set(data as unknown as MySqlUpdateSetSource<typeof spareParts>).where(eq(spareParts.id, id));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return db
        .select()
        .from(spareParts)
        .where(eq(spareParts.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(spareParts).where(eq(spareParts.id, input.id));
      return { success: true };
    }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const total = await db
      .select({ count: sql<number>`count(*)` })
      .from(spareParts);
    const byCategory = await db
      .select({
        categoryId: spareParts.categoryId,
        count: sql<number>`count(*)`,
      })
      .from(spareParts)
      .groupBy(spareParts.categoryId);
    return {
      total: total[0].count,
      byCategory,
    };
  }),
});
