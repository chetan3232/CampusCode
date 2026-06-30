import { Router } from "express";
import { getAnalyticsSummary, getAnalyticsReport } from "../controllers/analytics.controller";
import { authenticateToken, requireRoles } from "../middlewares/auth.middleware";

const analyticsRouter = Router();

// Apply auth protection - only Admins and Faculty can fetch analytics
analyticsRouter.use(authenticateToken as any, requireRoles(["ADMIN", "FACULTY"]) as any);

// @ts-ignore
analyticsRouter.get("/summary", getAnalyticsSummary);

// @ts-ignore
analyticsRouter.get("/report", getAnalyticsReport);

export default analyticsRouter;
