import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createComment = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { projectId, content, parentComment } = req.body;

    if (!projectId || !content) {
      return res.status(400).json({ error: "projectId and content are required" });
    }

    // Verify project exists
    const project = await prisma.project.findUnique({
      where: { id: projectId }
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // If it's a reply, verify parent comment exists
    if (parentComment) {
      const parent = await prisma.comment.findUnique({
        where: { id: parentComment }
      });
      if (!parent || parent.projectId !== projectId) {
        return res.status(400).json({ error: "Invalid parent comment ID" });
      }
    }

    const comment = await prisma.comment.create({
      data: {
        projectId,
        userId,
        parentComment: parentComment || null,
        content
      },
      include: {
        user: { select: { id: true, fullName: true, profileImage: true } }
      }
    });

    // Notify project owner
    if (project.ownerId !== userId) {
      await prisma.notification.create({
        data: {
          userId: project.ownerId,
          title: "New Comment on Your Project",
          message: `Someone commented on your project "${project.title}".`,
          type: "COMMENT"
        }
      });
    }

    // Notify parent comment author if it's a reply
    if (parentComment) {
      const parent = await prisma.comment.findUnique({ where: { id: parentComment } });
      if (parent && parent.userId !== userId && parent.userId !== project.ownerId) {
        await prisma.notification.create({
          data: {
            userId: parent.userId,
            title: "New Reply to Your Comment",
            message: `Someone replied to your comment on "${project.title}".`,
            type: "COMMENT"
          }
        });
      }
    }

    res.status(201).json({ message: "Comment posted successfully", comment });
  } catch (error) {
    console.error("Create Comment Error:", error);
    res.status(500).json({ error: "Failed to post comment" });
  }
};

export const updateComment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    const existingComment = await prisma.comment.findUnique({
      where: { id }
    });

    if (!existingComment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    // Authorization: only comment author can update
    if (existingComment.userId !== userId) {
      return res.status(403).json({ error: "You are not authorized to update this comment" });
    }

    const comment = await prisma.comment.update({
      where: { id },
      data: { content },
      include: {
        user: { select: { id: true, fullName: true, profileImage: true } }
      }
    });

    res.json({ message: "Comment updated successfully", comment });
  } catch (error) {
    console.error("Update Comment Error:", error);
    res.status(500).json({ error: "Failed to update comment" });
  }
};

export const deleteComment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const userRole = req.user?.role;

    const existingComment = await prisma.comment.findUnique({
      where: { id },
      include: { project: true }
    });

    if (!existingComment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    // Authorization: comment author, project owner, or admin can delete
    const isAuthor = existingComment.userId === userId;
    const isProjectOwner = existingComment.project.ownerId === userId;

    if (!isAuthor && !isProjectOwner && userRole !== "ADMIN") {
      return res.status(403).json({ error: "You are not authorized to delete this comment" });
    }

    await prisma.comment.delete({
      where: { id }
    });

    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Delete Comment Error:", error);
    res.status(500).json({ error: "Failed to delete comment" });
  }
};

export const getComments = async (req: AuthRequest, res: Response) => {
  try {
    const { projectId } = req.query;
    if (!projectId) {
      return res.status(400).json({ success: false, message: "projectId is required" });
    }

    const comments = await prisma.comment.findMany({
      where: { projectId: projectId as string },
      include: {
        user: {
          select: { id: true, fullName: true, profileImage: true }
        }
      },
      orderBy: { createdAt: "asc" }
    });

    // Structure flat comments into a nested tree
    const commentMap = new Map<string, any>();
    const rootComments: any[] = [];

    // Initialize map
    comments.forEach(c => {
      commentMap.set(c.id, { ...c, replies: [] });
    });

    // Populate replies and isolate roots
    comments.forEach(c => {
      const mapped = commentMap.get(c.id);
      if (c.parentComment) {
        const parent = commentMap.get(c.parentComment);
        if (parent) {
          parent.replies.push(mapped);
        } else {
          rootComments.push(mapped);
        }
      } else {
        rootComments.push(mapped);
      }
    });

    res.json({ success: true, data: rootComments });
  } catch (error) {
    console.error("Get Comments Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch comments" });
  }
};
