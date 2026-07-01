// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { suppliers, inventory, spareParts } from "@db/schema";
import { eq, and, sql } from "drizzle-orm";
import type { MySqlUpdateSetSource } from "drizzle-orm/mysql-core";

function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const supplierRouter = createRouter({
  list: publicQuery
    .input(
      z
        .object({
          city: z.string().optional(),
          isActive: z.boolean().optional(),
          query: z.string().optional(),
          page: z.number().min(1).default(1),
          limit: z.number().min(1).max(50).default(20),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const page = input?.page ?? 1;
      const limit = input?.limit ?? 20;
      const offset = (page - 1) * limit;

      const conditions = [];
      if (input?.city) {
        conditions.push(eq(suppliers.city, input.city));
      }
      if (input?.isActive !== undefined) {
        conditions.push(eq(suppliers.isActive, input.isActive));
      }
      if (input?.query) {
        conditions.push(
          sql`(${suppliers.name} LIKE ${`%${input.query}%`} OR ${suppliers.address} LIKE ${`%${input.query}%`})`
        );
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(suppliers)
        .where(whereClause);

      const items = await db
        .select()
        .from(suppliers)
        .where(whereClause)
        .orderBy(suppliers.name)
        .limit(limit)
        .offset(offset);

      return {
        suppliers: items,
        total: countResult[0].count,
        page,
        limit,
      };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const found = await db
        .select()
        .from(suppliers)
        .where(eq(suppliers.id, input.id))
        .limit(1);

      if (found.length === 0) return null;

      const supplier = found[0];

      const inv = await db
        .select({
          id: inventory.id,
          quantity: inventory.quantity,
          price: inventory.price,
          partId: inventory.partId,
          partName: spareParts.name,
          partNumber: spareParts.partNumber,
        })
        .from(inventory)
        .innerJoin(spareParts, eq(inventory.partId, spareParts.id))
        .where(eq(inventory.supplierId, input.id))
        .limit(20);

      return { ...supplier, inventory: inv };
    }),

  nearby: publicQuery
    .input(
      z.object({
        lat: z.number(),
        lng: z.number(),
        radius: z.number().min(1).max(100).default(10),
        partId: z.number().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();

      const allSuppliers = await db
        .select()
        .from(suppliers)
        .where(eq(suppliers.isActive, true));

      const withDistance = allSuppliers.map((s) => {
        const lat = parseFloat(s.latitude.toString());
        const lng = parseFloat(s.longitude.toString());
        const distance = haversineDistance(input.lat, input.lng, lat, lng);
        return { ...s, distance: Math.round(distance * 100) / 100 };
      });

      let filtered = withDistance.filter((s) => s.distance <= input.radius);

      if (input.partId) {
        const inv = await db
          .select({ supplierId: inventory.supplierId })
          .from(inventory)
          .where(eq(inventory.partId, input.partId));

        const supplierIds = new Set(inv.map((i) => i.supplierId));
        filtered = filtered.filter((s) => supplierIds.has(s.id));
      }

      filtered.sort((a, b) => a.distance - b.distance);

      return filtered;
    }),

  getCities: publicQuery.query(async () => {
    const db = getDb();
    const result = await db
      .select({ city: suppliers.city })
      .from(suppliers)
      .groupBy(suppliers.city)
      .orderBy(suppliers.city);
    return result.map((r) => r.city);
  }),

  create: adminQuery
    .input(
      z.object({
        name: z.string().min(1).max(255),
        address: z.string().min(1),
        city: z.string().min(1).max(100),
        phone: z.string().max(50).optional(),
        email: z.string().email().optional(),
        latitude: z.number(),
        longitude: z.number(),
        openingHours: z.record(z.string()).optional(),
        rating: z.number().min(0).max(5).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { latitude, longitude, rating, openingHours, ...rest } = input;
      const result = await db
        .insert(suppliers)
        .values({
          ...rest,
          latitude: String(latitude),
          longitude: String(longitude),
          rating: rating !== undefined ? String(rating) : undefined,
          openingHours: openingHours as Record<string, string> | undefined,
        } as unknown as typeof suppliers.$inferInsert)
        .$returningId();

      return db
        .select()
        .from(suppliers)
        .where(eq(suppliers.id, result[0].id))
        .limit(1)
        .then((r) => r[0]);
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1).max(255).optional(),
        address: z.string().optional(),
        city: z.string().min(1).max(100).optional(),
        phone: z.string().max(50).optional(),
        email: z.string().email().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        openingHours: z.record(z.string()).optional(),
        rating: z.number().min(0).max(5).optional(),
        isActive: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, latitude, longitude, rating, openingHours, ...data } = input;
      const updateData: Record<string, unknown> = { ...data };
      if (latitude !== undefined) updateData.latitude = String(latitude);
      if (longitude !== undefined) updateData.longitude = String(longitude);
      if (rating !== undefined) updateData.rating = String(rating);
      if (openingHours !== undefined) updateData.openingHours = openingHours;

      await db.update(suppliers).set(updateData as unknown as MySqlUpdateSetSource<typeof suppliers>).where(eq(suppliers.id, id));
      return db
        .select()
        .from(suppliers)
        .where(eq(suppliers.id, id))
        .limit(1)
        .then((r) => r[0]);
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(suppliers).where(eq(suppliers.id, input.id));
      return { success: true };
    }),

  stats: publicQuery.query(async () => {
    const db = getDb();
    const total = await db
      .select({ count: sql<number>`count(*)` })
      .from(suppliers);
    const byCity = await db
      .select({
        city: suppliers.city,
        count: sql<number>`count(*)`,
      })
      .from(suppliers)
      .groupBy(suppliers.city);
    return {
      total: total[0].count,
      byCity,
    };
  }),
});
