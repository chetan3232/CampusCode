import { Router } from "express";
import { getNotifications, markNotificationsAsRead } from "../controllers/notification.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const notificationRouter = Router();

// @ts-ignore
notificationRouter.get("/", authenticateToken, getNotifications);
// @ts-ignore
notificationRouter.put("/read", authenticateToken, markNotificationsAsRead);

export default notificationRouter;
