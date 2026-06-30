import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const recordDownload = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id || null;
    const { projectId } = req.body;
    
    if (!projectId) {
      return res.status(400).json({ success: false, message: "projectId is required" });
    }

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });

    const download = await prisma.download.create({
      data: {
        projectId,
        userId,
        ipAddress: req.ip || req.socket.remoteAddress || null
      }
    });

    // Create notification if project owner is not the downloader
    if (project.ownerId !== userId) {
      await prisma.notification.create({
        data: {
          userId: project.ownerId,
          title: "New Project Download",
          message: `Your project "${project.title}" has been downloaded.`,
          type: "DOWNLOAD"
        }
      });
    }

    // Audit Log
    createAuditLog(
      userId,
      "DOWNLOAD_PROJECT",
      "Project",
      projectId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ success: true, message: "Download recorded successfully", data: download });
  } catch (error) {
    console.error("Record Download Error:", error);
    res.status(500).json({ success: false, message: "Failed to record download" });
  }
};

export const getDownloads = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserRole = req.user?.role;
    if (currentUserRole !== "ADMIN") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { projectId, limit, page } = req.query;
    const take = limit ? parseInt(limit as string) : 50;
    const skip = page ? (parseInt(page as string) - 1) * take : 0;

    const whereClause: any = {};
    if (projectId) {
      whereClause.projectId = projectId as string;
    }

    const [downloads, total] = await prisma.$transaction([
      prisma.download.findMany({
        where: whereClause,
        include: {
          project: { select: { title: true, ownerId: true } },
          user: { select: { fullName: true, email: true } }
        },
        orderBy: { downloadedAt: "desc" },
        take,
        skip
      }),
      prisma.download.count({ where: whereClause })
    ]);

    res.json({
      success: true,
      data: downloads,
      meta: {
        total,
        page: page ? parseInt(page as string) : 1,
        limit: take
      }
    });
  } catch (error) {
    console.error("Get Downloads Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch downloads" });
  }
};

export const getDownloadHistory = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const downloads = await prisma.download.findMany({
      where: { userId },
      include: {
        project: {
          select: { id: true, title: true, slug: true, description: true }
        }
      },
      orderBy: { downloadedAt: "desc" }
    });

    res.json({ success: true, data: downloads });
  } catch (error) {
    console.error("Get Download History Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch download history" });
  }
};
