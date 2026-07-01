// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { carMakes, carModels } from "@db/schema";
import { eq, sql } from "drizzle-orm";

export const carRouter = createRouter({
  listMakes: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(carMakes).orderBy(carMakes.name);
  }),

  getMakeById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const found = await db
        .select()
        .from(carMakes)
        .where(eq(carMakes.id, input.id))
        .limit(1);
      return found[0] ?? null;
    }),

  listModels: publicQuery
    .input(z.object({ makeId: z.number().optional() }))
    .query(async ({ input }) => {
      const db = getDb();
      if (input.makeId) {
        return db
          .select()
          .from(carModels)
          .where(eq(carModels.makeId, input.makeId))
          .orderBy(carModels.name);
      }
      return db.select().from(carModels).orderBy(carModels.name);
    }),

  getModelsByMake: publicQuery
    .input(z.object({ makeId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(carModels)
        .where(eq(carModels.makeId, input.makeId))
        .orderBy(carModels.name);
    }),

  createMake: adminQuery
    .input(
      z.object({
        name: z.string().min(1).max(255),
        country: z.string().max(100).optional(),
        logo: z.string().max(500).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(carMakes).values(input).$returningId();
      return db
        .select()
        .from(carMakes)
        .where(eq(carMakes.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  createModel: adminQuery
    .input(
      z.object({
        makeId: z.number(),
        name: z.string().min(1).max(255),
        yearFrom: z.number().min(1900).max(2030),
        yearTo: z.number().min(1900).max(2030).optional(),
        engineType: z.string().max(100).optional(),
        bodyType: z.string().max(100).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(carModels).values(input).$returningId();
      return db
        .select()
        .from(carModels)
        .where(eq(carModels.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  updateMake: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        country: z.string().max(100).optional(),
        logo: z.string().max(500).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(carMakes).set(data).where(eq(carMakes.id, id));
      return db
        .select()
        .from(carMakes)
        .where(eq(carMakes.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  updateModel: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        yearFrom: z.number().optional(),
        yearTo: z.number().optional(),
        engineType: z.string().max(100).optional(),
        bodyType: z.string().max(100).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(carModels).set(data).where(eq(carModels.id, id));
      return db
        .select()
        .from(carModels)
        .where(eq(carModels.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  deleteMake: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(carMakes).where(eq(carMakes.id, input.id));
      return { success: true };
    }),

  deleteModel: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(carModels).where(eq(carModels.id, input.id));
      return { success: true };
    }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const makesCount = await db
      .select({ count: sql<number>`count(*)` })
      .from(carMakes);
    const modelsCount = await db
      .select({ count: sql<number>`count(*)` })
      .from(carModels);
    return {
      makes: makesCount[0].count,
      models: modelsCount[0].count,
    };
  }),
});
