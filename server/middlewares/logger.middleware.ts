import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";
import prisma from "../prisma";
import { AuthRequest } from "./auth.middleware";

// Middleware to time Express requests and log them
export const requestTimer = (req: Request, res: Response, next: NextFunction) => {
  const start = process.hrtime();

  res.on("finish", () => {
    const diff = process.hrtime(start);
    const durationInMs = (diff[0] * 1e9 + diff[1]) / 1e6;
    const message = `${req.method} ${req.originalUrl} ${res.statusCode} - ${durationInMs.toFixed(2)}ms`;

    if (res.statusCode >= 500) {
      logger.error(message);
    } else if (res.statusCode >= 400) {
      logger.warning(message);
    } else {
      logger.info(message);
    }
  });

  next();
};

// Utility function to manually log user activity to the database
export const createAuditLog = async (
  userId: string | null,
  action: string,
  entity: string,
  entityId: string,
  ip?: string,
  device?: string
) => {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        ip: ip || null,
        device: device || null
      }
    });
  } catch (err) {
    logger.error("Failed to create audit log in DB", err);
  }
};

// Helper middleware to automatically log request activity to DB on successful completion
export const logActivity = (action: string, entity: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const originalSend = res.send;

    res.send = function (body) {
      res.send = originalSend;
      const response = res.send(body);

      // Only write to DB for successful actions (2xx status codes)
      if (res.statusCode >= 200 && res.statusCode < 300) {
        const userId = req.user?.id || null;
        let entityId = req.params.id || "";

        if (!entityId && body) {
          try {
            const parsed = JSON.parse(body);
            entityId = parsed?.id || parsed?.data?.id || parsed?.project?.id || parsed?.user?.id || "";
          } catch (e) {}
        }

        createAuditLog(
          userId,
          action,
          entity,
          entityId,
          req.ip || req.socket.remoteAddress || undefined,
          req.headers["user-agent"] || undefined
        );
      }

      return response;
    };

    next();
  };
};
