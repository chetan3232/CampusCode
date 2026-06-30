import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const addBookmark = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const { projectId } = req.body;
    if (!projectId) return res.status(400).json({ success: false, message: "projectId is required" });

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });

    // Check if already bookmarked
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    if (existingBookmark) {
      return res.status(400).json({ success: false, message: "Project is already bookmarked" });
    }

    const bookmark = await prisma.bookmark.create({
      data: {
        projectId,
        userId
      }
    });

    createAuditLog(
      userId,
      "BOOKMARK_PROJECT",
      "Project",
      projectId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ success: true, message: "Project bookmarked successfully", data: bookmark });
  } catch (error) {
    console.error("Bookmark Error:", error);
    res.status(500).json({ success: false, message: "Failed to bookmark project" });
  }
};

export const getBookmarks = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const bookmarks = await prisma.bookmark.findMany({
      where: { userId },
      include: {
        project: {
          include: {
            owner: { select: { id: true, fullName: true, profileImage: true } },
            category: true,
            branch: true,
            _count: {
              select: { likes: true, comments: true, downloads: true }
            }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    // Map bookmarks to return clean project items list
    const projects = bookmarks.map(b => b.project);

    res.json({ success: true, data: projects });
  } catch (error) {
    console.error("Get Bookmarks Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch bookmarks" });
  }
};

export const removeBookmark = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const projectId = (req.body.projectId || req.query.projectId) as string;
    if (!projectId) return res.status(400).json({ success: false, message: "projectId is required" });

    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    if (!existingBookmark) {
      return res.status(404).json({ success: false, message: "Bookmark not found" });
    }

    await prisma.bookmark.delete({
      where: {
        projectId_userId: {
          projectId,
          userId
        }
      }
    });

    createAuditLog(
      userId,
      "REMOVE_BOOKMARK",
      "Project",
      projectId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "Bookmark removed successfully" });
  } catch (error) {
    console.error("Remove Bookmark Error:", error);
    res.status(500).json({ success: false, message: "Failed to remove bookmark" });
  }
};
