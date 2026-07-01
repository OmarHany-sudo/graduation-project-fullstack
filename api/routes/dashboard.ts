// @ts-nocheck
import { createRouter, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import {
  users,
  spareParts,
  suppliers,
  problems,
  searchHistory,
  inventory,
  carMakes,
  carModels,
  categories,
} from "@db/schema";
import { sql, desc } from "drizzle-orm";

export const dashboardRouter = createRouter({
  stats: adminQuery.query(async () => {
    const db = getDb();

    const [
      usersCount,
      partsCount,
      storesCount,
      problemsCount,
      searchesCount,
      makesCount,
      modelsCount,
      categoriesCount,
      inventoryCount,
    ] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(users),
      db.select({ count: sql<number>`count(*)` }).from(spareParts),
      db.select({ count: sql<number>`count(*)` }).from(suppliers),
      db.select({ count: sql<number>`count(*)` }).from(problems),
      db.select({ count: sql<number>`count(*)` }).from(searchHistory),
      db.select({ count: sql<number>`count(*)` }).from(carMakes),
      db.select({ count: sql<number>`count(*)` }).from(carModels),
      db.select({ count: sql<number>`count(*)` }).from(categories),
      db.select({ count: sql<number>`count(*)` }).from(inventory),
    ]);

    return {
      totalUsers: usersCount[0].count,
      totalParts: partsCount[0].count,
      totalStores: storesCount[0].count,
      totalProblems: problemsCount[0].count,
      totalSearches: searchesCount[0].count,
      totalMakes: makesCount[0].count,
      totalModels: modelsCount[0].count,
      totalCategories: categoriesCount[0].count,
      totalInventoryItems: inventoryCount[0].count,
    };
  }),

  recentActivity: adminQuery.query(async () => {
    const db = getDb();

    const recentSearches = await db
      .select()
      .from(searchHistory)
      .orderBy(desc(searchHistory.createdAt))
      .limit(10);

    return recentSearches.map((s) => ({
      type: "search",
      description: `${s.searchType}: ${s.query}`,
      createdAt: s.createdAt,
    }));
  }),

  searchAnalytics: adminQuery
    .query(async () => {
      const db = getDb();
      const results = await db
        .select({
          date: sql<string>`DATE(${searchHistory.createdAt})`,
          count: sql<number>`count(*)`,
        })
        .from(searchHistory)
        .groupBy(sql`DATE(${searchHistory.createdAt})`)
        .orderBy(sql`DATE(${searchHistory.createdAt})`)
        .limit(30);

      return results;
    }),
});
