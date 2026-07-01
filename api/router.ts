import { authRouter } from "./auth-router";
import { localAuthRouter } from "./local-auth-router";
import { createRouter, publicQuery } from "./middleware";
import { carRouter } from "./routes/cars";
import { partRouter } from "./routes/parts";
import { problemRouter } from "./routes/problems";
import { supplierRouter } from "./routes/suppliers";
import { inventoryRouter } from "./routes/inventory";
import { userRouter } from "./routes/users";
import { favoriteRouter } from "./routes/favorites";
import { searchRouter } from "./routes/search";
import { dashboardRouter } from "./routes/dashboard";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  localAuth: localAuthRouter,
  car: carRouter,
  part: partRouter,
  problem: problemRouter,
  supplier: supplierRouter,
  inventory: inventoryRouter,
  user: userRouter,
  favorite: favoriteRouter,
  search: searchRouter,
  dashboard: dashboardRouter,
});

export type AppRouter = typeof appRouter;
