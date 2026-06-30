import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const getReviews = async (req: AuthRequest, res: Response) => {
  try {
    const { projectId } = req.query;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    const whereClause: any = {};
    if (projectId) {
      whereClause.projectId = projectId as string;
    }

    // Role-based visibility logic
    if (currentUserRole !== "ADMIN" && currentUserRole !== "FACULTY") {
      // Students/Public can only see SUBMITTED reviews
      whereClause.status = "SUBMITTED";
      
      // If we are filtering by project, check if student belongs to that project or if it's public
      if (projectId) {
        const project = await prisma.project.findUnique({
          where: { id: projectId as string },
          include: { members: true }
        });
        if (project && project.visibility === "PRIVATE") {
          const isMember = project.members.some(m => m.studentId === currentUserId);
          const isOwner = project.ownerId === currentUserId;
          if (!isOwner && !isMember) {
            return res.status(403).json({ error: "Access denied to project reviews" });
          }
        }
      }
    }

    const reviews = await prisma.review.findMany({
      where: whereClause,
      include: {
        project: { select: { title: true, ownerId: true } },
        faculty: { include: { user: { select: { fullName: true, profileImage: true } } } }
      },
      orderBy: { reviewedAt: "desc" }
    });

    res.json(reviews);
  } catch (error) {
    console.error("Get Reviews Error:", error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const createReview = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserId = req.user?.id;
    const { projectId, rating, innovation, coding, documentation, ui, remarks, status } = req.body;

    // Verify user is registered as Faculty
    const faculty = await prisma.faculty.findUnique({
      where: { userId: currentUserId }
    });

    if (!faculty) {
      return res.status(403).json({ error: "Only registered faculty can perform reviews" });
    }

    const project = await prisma.project.findUnique({
      where: { id: projectId }
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Check if review already exists from this faculty
    const existingReview = await prisma.review.findFirst({
      where: { projectId, facultyId: faculty.id }
    });

    if (existingReview) {
      return res.status(400).json({ error: "You have already reviewed this project. Please update the existing review instead." });
    }

    const reviewStatus = status === "DRAFT" ? "DRAFT" : "SUBMITTED";

    const review = await prisma.$transaction(async (tx) => {
      // 1. Create review
      const newReview = await tx.review.create({
        data: {
          projectId,
          facultyId: faculty.id,
          rating: parseInt(rating),
          innovation: parseInt(innovation),
          coding: parseInt(coding),
          documentation: parseInt(documentation),
          ui: parseInt(ui),
          remarks: remarks || null,
          status: reviewStatus
        }
      });

      // 2. If review is submitted, update project status
      if (reviewStatus === "SUBMITTED") {
        // Simple rules: average score threshold or review status
        // A rating >= 3 approves, otherwise rejects
        const newProjectStatus = parseInt(rating) >= 3 ? "APPROVED" : "REJECTED";
        await tx.project.update({
          where: { id: projectId },
          data: { status: newProjectStatus }
        });

        // Create notification for the project owner
        await tx.notification.create({
          data: {
            userId: project.ownerId,
            title: `Project Review: ${newProjectStatus}`,
            message: `Your project "${project.title}" has been reviewed by faculty. Status: ${newProjectStatus}.`,
            type: "REVIEW"
          }
        });
      } else {
        // If draft, mark project as reviewing
        await tx.project.update({
          where: { id: projectId },
          data: { status: "REVIEWING" }
        });
      }

      return newReview;
    });

    res.status(201).json({ message: "Review created successfully", review });
  } catch (error) {
    console.error("Create Review Error:", error);
    res.status(500).json({ error: "Failed to create review" });
  }
};

export const updateReview = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;
    const { rating, innovation, coding, documentation, ui, remarks, status } = req.body;

    const existingReview = await prisma.review.findUnique({
      where: { id },
      include: { faculty: true, project: true }
    });

    if (!existingReview) {
      return res.status(404).json({ error: "Review not found" });
    }

    // Check authorization: only the faculty reviewer or admin can modify
    if (existingReview.faculty.userId !== currentUserId && req.user?.role !== "ADMIN") {
      return res.status(403).json({ error: "You are not authorized to edit this review" });
    }

    const reviewStatus = status || existingReview.status;

    const updatedReview = await prisma.$transaction(async (tx) => {
      const r = await tx.review.update({
        where: { id },
        data: {
          rating: rating ? parseInt(rating) : undefined,
          innovation: innovation ? parseInt(innovation) : undefined,
          coding: coding ? parseInt(coding) : undefined,
          documentation: documentation ? parseInt(documentation) : undefined,
          ui: ui ? parseInt(ui) : undefined,
          remarks: remarks !== undefined ? remarks : undefined,
          status: reviewStatus
        }
      });

      // Update project status if review changed to SUBMITTED
      if (existingReview.status === "DRAFT" && reviewStatus === "SUBMITTED") {
        const finalRating = rating ? parseInt(rating) : existingReview.rating;
        const newProjectStatus = finalRating >= 3 ? "APPROVED" : "REJECTED";

        await tx.project.update({
          where: { id: existingReview.projectId },
          data: { status: newProjectStatus }
        });

        await tx.notification.create({
          data: {
            userId: existingReview.project.ownerId,
            title: `Project Review: ${newProjectStatus}`,
            message: `Your project "${existingReview.project.title}" has been reviewed by faculty. Status: ${newProjectStatus}.`,
            type: "REVIEW"
          }
        });
      }

      return r;
    });

    res.json({ message: "Review updated successfully", review: updatedReview });
  } catch (error) {
    console.error("Update Review Error:", error);
    res.status(500).json({ error: "Failed to update review" });
  }
};

export const deleteReview = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    const existingReview = await prisma.review.findUnique({
      where: { id },
      include: { faculty: true }
    });

    if (!existingReview) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    // Check authorization: only the reviewer faculty or admin can delete
    if (existingReview.faculty.userId !== currentUserId && currentUserRole !== "ADMIN") {
      return res.status(403).json({ success: false, message: "You are not authorized to delete this review" });
    }

    await prisma.review.delete({
      where: { id }
    });

    createAuditLog(
      currentUserId || null,
      "DELETE_REVIEW",
      "Review",
      id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "Review deleted successfully" });
  } catch (error) {
    console.error("Delete Review Error:", error);
    res.status(500).json({ success: false, message: "Failed to delete review" });
  }
};
