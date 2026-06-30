import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

export const getNotifications = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { limit } = req.query;
    const takeLimit = limit ? parseInt(limit as string) : 50;

    const notifications = await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: takeLimit
    });

    res.json(notifications);
  } catch (error) {
    console.error("Get Notifications Error:", error);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

export const markNotificationsAsRead = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id } = req.body; // Can be a single ID or empty (to mark all as read)

    if (id) {
      // Mark specific notification as read
      const existingNotification = await prisma.notification.findUnique({
        where: { id }
      });

      if (!existingNotification) {
        return res.status(404).json({ error: "Notification not found" });
      }

      if (existingNotification.userId !== userId) {
        return res.status(403).json({ error: "Unauthorized access to notification" });
      }

      const updated = await prisma.notification.update({
        where: { id },
        data: { isRead: true }
      });

      return res.json({ message: "Notification marked as read", notification: updated });
    } else {
      // Mark all user notifications as read
      await prisma.notification.updateMany({
        where: { userId, isRead: false },
        data: { isRead: true }
      });

      return res.json({ message: "All notifications marked as read" });
    }
  } catch (error) {
    console.error("Mark Notifications Read Error:", error);
    res.status(500).json({ error: "Failed to update notification state" });
  }
};

export const deleteNotification = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { id } = req.params;

    const existingNotification = await prisma.notification.findUnique({
      where: { id }
    });

    if (!existingNotification) {
      return res.status(404).json({ success: false, message: "Notification not found" });
    }

    if (existingNotification.userId !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized access to notification" });
    }

    await prisma.notification.delete({
      where: { id }
    });

    res.json({ success: true, message: "Notification deleted successfully" });
  } catch (error) {
    console.error("Delete Notification Error:", error);
    res.status(500).json({ success: false, message: "Failed to delete notification" });
  }
};
