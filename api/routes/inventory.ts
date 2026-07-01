// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { inventory, spareParts, suppliers } from "@db/schema";
import { eq, and, sql } from "drizzle-orm";

export const inventoryRouter = createRouter({
  getByPart: publicQuery
    .input(z.object({ partId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select({
          id: inventory.id,
          quantity: inventory.quantity,
          price: inventory.price,
          lastUpdated: inventory.lastUpdated,
          supplierId: inventory.supplierId,
          supplierName: suppliers.name,
          supplierCity: suppliers.city,
          supplierRating: suppliers.rating,
        })
        .from(inventory)
        .innerJoin(suppliers, eq(inventory.supplierId, suppliers.id))
        .where(eq(inventory.partId, input.partId));
    }),

  getBySupplier: publicQuery
    .input(z.object({ supplierId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select({
          id: inventory.id,
          quantity: inventory.quantity,
          price: inventory.price,
          lastUpdated: inventory.lastUpdated,
          partId: inventory.partId,
          partName: spareParts.name,
          partNumber: spareParts.partNumber,
        })
        .from(inventory)
        .innerJoin(spareParts, eq(inventory.partId, spareParts.id))
        .where(eq(inventory.supplierId, input.supplierId));
    }),

  list: adminQuery
    .input(
      z
        .object({
          page: z.number().min(1).default(1),
          limit: z.number().min(1).max(100).default(50),
          supplierId: z.number().optional(),
          partId: z.number().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const page = input?.page ?? 1;
      const limit = input?.limit ?? 50;
      const offset = (page - 1) * limit;

      const conditions = [];
      if (input?.supplierId) {
        conditions.push(eq(inventory.supplierId, input.supplierId));
      }
      if (input?.partId) {
        conditions.push(eq(inventory.partId, input.partId));
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      const items = await db
        .select({
          id: inventory.id,
          quantity: inventory.quantity,
          price: inventory.price,
          lastUpdated: inventory.lastUpdated,
          partId: inventory.partId,
          partName: spareParts.name,
          supplierId: inventory.supplierId,
          supplierName: suppliers.name,
        })
        .from(inventory)
        .innerJoin(spareParts, eq(inventory.partId, spareParts.id))
        .innerJoin(suppliers, eq(inventory.supplierId, suppliers.id))
        .where(whereClause)
        .orderBy(inventory.lastUpdated)
        .limit(limit)
        .offset(offset);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(inventory)
        .where(whereClause);

      return {
        items,
        total: countResult[0].count,
        page,
        limit,
      };
    }),

  create: adminQuery
    .input(
      z.object({
        partId: z.number(),
        supplierId: z.number(),
        quantity: z.number().min(0),
        price: z.number().positive(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db
        .insert(inventory)
        .values({
          partId: input.partId,
          supplierId: input.supplierId,
          quantity: input.quantity,
          price: input.price.toString(),
        })
        .$returningId();

      return db
        .select()
        .from(inventory)
        .where(eq(inventory.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        quantity: z.number().min(0).optional(),
        price: z.number().positive().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { ...data };
      if (data.price !== undefined) updateData.price = data.price.toString();

      await db.update(inventory).set(updateData).where(eq(inventory.id, id));
      return db
        .select()
        .from(inventory)
        .where(eq(inventory.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(inventory).where(eq(inventory.id, input.id));
      return { success: true };
    }),
});
