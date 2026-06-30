import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const likeProject = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const { projectId } = req.body;
    if (!projectId) return res.status(400).json({ success: false, message: "projectId is required" });

    // Verify project exists
    const project = await prisma.project.findUnique({
      where: { id: projectId }
    });

    if (!project) return res.status(404).json({ success: false, message: "Project not found" });

    // Check if already liked (one like per user)
    const existingLike = await prisma.like.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    if (existingLike) {
      return res.status(400).json({ success: false, message: "You have already liked this project" });
    }

    const like = await prisma.like.create({
      data: {
        projectId,
        userId
      }
    });

    // Notify project owner
    if (project.ownerId !== userId) {
      await prisma.notification.create({
        data: {
          userId: project.ownerId,
          title: "New Like on Your Project",
          message: `Someone liked your project "${project.title}".`,
          type: "LIKE"
        }
      });
    }

    // Audit Log
    createAuditLog(
      userId,
      "LIKE_PROJECT",
      "Project",
      projectId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ success: true, message: "Project liked successfully", data: like });
  } catch (error) {
    console.error("Like Project Error:", error);
    res.status(500).json({ success: false, message: "Failed to like project" });
  }
};

export const unlikeProject = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    // Support both body and query parameter for flexibility
    const projectId = (req.body.projectId || req.query.projectId) as string;
    if (!projectId) return res.status(400).json({ success: false, message: "projectId is required" });

    const existingLike = await prisma.like.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    if (!existingLike) {
      return res.status(404).json({ success: false, message: "Like not found" });
    }

    await prisma.like.delete({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    // Audit Log
    createAuditLog(
      userId,
      "UNLIKE_PROJECT",
      "Project",
      projectId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "Project unliked successfully" });
  } catch (error) {
    console.error("Unlike Project Error:", error);
    res.status(500).json({ success: false, message: "Failed to unlike project" });
  }
};

export const getProjectLikes = async (req: AuthRequest, res: Response) => {
  try {
    const { projectId } = req.query;
    if (!projectId) return res.status(400).json({ success: false, message: "projectId is required" });

    const currentUserId = req.user?.id;

    const [likesCount, userLiked] = await Promise.all([
      prisma.like.count({ where: { projectId: projectId as string } }),
      currentUserId
        ? prisma.like.findUnique({
            where: {
              projectId_userId: {
                projectId: projectId as string,
                userId: currentUserId
              }
            }
          })
        : Promise.resolve(null)
    ]);

    res.json({
      success: true,
      data: {
        count: likesCount,
        liked: !!userLiked
      }
    });
  } catch (error) {
    console.error("Get Likes Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch likes" });
  }
};
