import { relations } from "drizzle-orm";
import {
  users,
  carMakes,
  carModels,
  categories,
  spareParts,
  problems,
  problemPartMapping,
  suppliers,
  inventory,
  userFavorites,
  searchHistory,
} from "./schema";

export const usersRelations = relations(users, ({ many }) => ({
  favorites: many(userFavorites),
  searchHistory: many(searchHistory),
}));

export const carMakesRelations = relations(carMakes, ({ many }) => ({
  models: many(carModels),
}));

export const carModelsRelations = relations(carModels, ({ one }) => ({
  make: one(carMakes, {
    fields: [carModels.makeId],
    references: [carMakes.id],
  }),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  parts: many(spareParts),
}));

export const sparePartsRelations = relations(spareParts, ({ one, many }) => ({
  category: one(categories, {
    fields: [spareParts.categoryId],
    references: [categories.id],
  }),
  problemMappings: many(problemPartMapping),
  inventory: many(inventory),
  favorites: many(userFavorites),
}));

export const problemsRelations = relations(problems, ({ many }) => ({
  partMappings: many(problemPartMapping),
}));

export const problemPartMappingRelations = relations(
  problemPartMapping,
  ({ one }) => ({
    problem: one(problems, {
      fields: [problemPartMapping.problemId],
      references: [problems.id],
    }),
    part: one(spareParts, {
      fields: [problemPartMapping.partId],
      references: [spareParts.id],
    }),
  })
);

export const suppliersRelations = relations(suppliers, ({ many }) => ({
  inventory: many(inventory),
}));

export const inventoryRelations = relations(inventory, ({ one }) => ({
  part: one(spareParts, {
    fields: [inventory.partId],
    references: [spareParts.id],
  }),
  supplier: one(suppliers, {
    fields: [inventory.supplierId],
    references: [suppliers.id],
  }),
}));

export const userFavoritesRelations = relations(userFavorites, ({ one }) => ({
  user: one(users, {
    fields: [userFavorites.userId],
    references: [users.id],
  }),
  part: one(spareParts, {
    fields: [userFavorites.partId],
    references: [spareParts.id],
  }),
}));

export const searchHistoryRelations = relations(searchHistory, ({ one }) => ({
  user: one(users, {
    fields: [searchHistory.userId],
    references: [users.id],
  }),
}));
