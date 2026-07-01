import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  decimal,
  int,
  json,
  boolean,
  index,
} from "drizzle-orm/mysql-core";

// ─── Users ──────────────────────────────────────────────────────────
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  password: varchar("password", { length: 255 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  location: varchar("location", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Car Makes ──────────────────────────────────────────────────────
export const carMakes = mysqlTable("car_makes", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  logo: varchar("logo", { length: 500 }),
  country: varchar("country", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CarMake = typeof carMakes.$inferSelect;

// ─── Car Models ─────────────────────────────────────────────────────
export const carModels = mysqlTable("car_models", {
  id: serial("id").primaryKey(),
  makeId: bigint("make_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => carMakes.id),
  name: varchar("name", { length: 255 }).notNull(),
  yearFrom: int("year_from").notNull(),
  yearTo: int("year_to"),
  engineType: varchar("engine_type", { length: 100 }),
  bodyType: varchar("body_type", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CarModel = typeof carModels.$inferSelect;

// ─── Categories ─────────────────────────────────────────────────────
export const categories = mysqlTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  icon: varchar("icon", { length: 100 }),
  description: text("description"),
  parentId: bigint("parent_id", { mode: "number", unsigned: true }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Category = typeof categories.$inferSelect;

// ─── Spare Parts ────────────────────────────────────────────────────
export const spareParts = mysqlTable("spare_parts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  partNumber: varchar("part_number", { length: 255 }).notNull().unique(),
  oemNumber: varchar("oem_number", { length: 255 }),
  categoryId: bigint("category_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => categories.id),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  image: varchar("image", { length: 500 }),
  compatibility: json("compatibility").$type<number[]>(),
  specifications: json("specifications").$type<Record<string, string>>(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type SparePart = typeof spareParts.$inferSelect;

// ─── Problems ───────────────────────────────────────────────────────
export const problems = mysqlTable("problems", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  symptoms: json("symptoms").$type<string[]>(),
  severity: mysqlEnum("severity", ["low", "medium", "high", "critical"])
    .default("medium")
    .notNull(),
  affectedSystems: json("affected_systems").$type<string[]>(),
  estimatedCost: varchar("estimated_cost", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Problem = typeof problems.$inferSelect;

// ─── Problem Part Mapping ───────────────────────────────────────────
export const problemPartMapping = mysqlTable("problem_part_mapping", {
  id: serial("id").primaryKey(),
  problemId: bigint("problem_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => problems.id),
  partId: bigint("part_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => spareParts.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ProblemPartMapping = typeof problemPartMapping.$inferSelect;

// ─── Suppliers (Stores) ─────────────────────────────────────────────
export const suppliers = mysqlTable(
  "suppliers",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    address: text("address").notNull(),
    city: varchar("city", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    email: varchar("email", { length: 255 }),
    latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
    longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
    openingHours: json("opening_hours").$type<Record<string, string>>(),
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    reviewCount: int("review_count").default(0),
    isActive: boolean("is_active").default(true).notNull(),
    image: varchar("image", { length: 500 }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("idx_city").on(table.city),
    index("idx_location").on(table.latitude, table.longitude),
  ]
);

export type Supplier = typeof suppliers.$inferSelect;

// ─── Inventory ──────────────────────────────────────────────────────
export const inventory = mysqlTable(
  "inventory",
  {
    id: serial("id").primaryKey(),
    partId: bigint("part_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => spareParts.id),
    supplierId: bigint("supplier_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => suppliers.id),
    quantity: int("quantity").notNull().default(0),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    lastUpdated: timestamp("last_updated").defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_inventory_part").on(table.partId),
    index("idx_inventory_supplier").on(table.supplierId),
  ]
);

export type InventoryItem = typeof inventory.$inferSelect;

// ─── User Favorites ─────────────────────────────────────────────────
export const userFavorites = mysqlTable("user_favorites", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => users.id),
  partId: bigint("part_id", { mode: "number", unsigned: true })
    .notNull()
    .references(() => spareParts.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type UserFavorite = typeof userFavorites.$inferSelect;

// ─── Search History ─────────────────────────────────────────────────
export const searchHistory = mysqlTable("search_history", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).references(
    () => users.id
  ),
  searchType: mysqlEnum("search_type", [
    "vehicle",
    "problem",
    "part",
    "store",
  ]).notNull(),
  query: text("query").notNull(),
  results: int("results").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SearchHistory = typeof searchHistory.$inferSelect;
