import { Router } from "express";
import {
  getDashboardStats,
  toggleUserDisable,
  getAdminProjects,
  getAdminReports,
  createCategory,
  createBranch,
  updateSettings
} from "../controllers/admin.controller";
import { getUsers } from "../controllers/user.controller";
import { authenticateToken, requireRoles } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import {
  createCategorySchema,
  createBranchSchema,
  systemSettingsSchema
} from "../validators";

const adminRouter = Router();

// Apply auth and admin-role checks globally to all routes below
adminRouter.use(authenticateToken as any, requireRoles(["ADMIN"]) as any);

// @ts-ignore
adminRouter.get("/dashboard", getDashboardStats);

// @ts-ignore
adminRouter.get("/users", getUsers);

// @ts-ignore
adminRouter.patch("/users/:id/disable", toggleUserDisable);

// @ts-ignore
adminRouter.get("/projects", getAdminProjects);

// @ts-ignore
adminRouter.get("/reports", getAdminReports);

// @ts-ignore
adminRouter.post("/categories", validateRequest(createCategorySchema), createCategory);

// @ts-ignore
adminRouter.post("/branches", validateRequest(createBranchSchema), createBranch);

// @ts-ignore
adminRouter.post("/settings", validateRequest(systemSettingsSchema), updateSettings);

export default adminRouter;
