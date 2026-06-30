import { Router } from "express";
import { 
  getNotifications, 
  markNotificationsAsRead, 
  deleteNotification 
} from "../controllers/notification.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const notificationRouter = Router();

// @ts-ignore
notificationRouter.get("/", authenticateToken, getNotifications);

// @ts-ignore
notificationRouter.put("/read", authenticateToken, markNotificationsAsRead);

// @ts-ignore
notificationRouter.delete("/:id", authenticateToken, deleteNotification);

export default notificationRouter;
