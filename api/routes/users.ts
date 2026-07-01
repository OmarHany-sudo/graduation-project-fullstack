// @ts-nocheck
// @ts-nocheck
import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { users } from "@db/schema";
import { eq, sql, desc } from "drizzle-orm";

export const userRouter = createRouter({
  me: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const found = await db
      .select()
      .from(users)
      .where(eq(users.id, ctx.user.id))
      .limit(1);
    if (found.length === 0) return null;
    const user = found[0];
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      location: user.location,
      createdAt: user.createdAt,
    };
  }),

  updateProfile: authedQuery
    .input(
      z.object({
        name: z.string().min(1).max(100).optional(),
        location: z.string().max(255).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      await db
        .update(users)
        .set(input)
        .where(eq(users.id, ctx.user.id));

      return db
        .select()
        .from(users)
        .where(eq(users.id, ctx.user.id))
        .limit(1)
        .then((r) => {
          const user = r[0];
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            location: user.location,
            createdAt: user.createdAt,
          };
        });
    }),

  list: adminQuery
    .input(
      z
        .object({
          page: z.number().min(1).default(1),
          limit: z.number().min(1).max(100).default(20),
          search: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const page = input?.page ?? 1;
      const limit = input?.limit ?? 20;
      const offset = (page - 1) * limit;

      let query = db.select().from(users).orderBy(desc(users.createdAt));

      if (input?.search) {
        query = query.where(
          sql`(${users.name} LIKE ${`%${input.search}%`} OR ${users.email} LIKE ${`%${input.search}%`})`
        ) as typeof query;
      }

      const items = await query.limit(limit).offset(offset);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(users);

      return {
        users: items.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          avatar: u.avatar,
          location: u.location,
          createdAt: u.createdAt,
          lastSignInAt: u.lastSignInAt,
        })),
        total: countResult[0].count,
        page,
        limit,
      };
    }),

  updateRole: adminQuery
    .input(
      z.object({
        id: z.number(),
        role: z.enum(["user", "admin"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(users)
        .set({ role: input.role })
        .where(eq(users.id, input.id));
      return { success: true };
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(users).where(eq(users.id, input.id));
      return { success: true };
    }),
});
