import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    const [
      totalStudents,
      totalFaculty,
      totalAdmins,
      pendingProjects,
      approvedProjects,
      rejectedProjects,
      totalDownloads,
      totalComments
    ] = await prisma.$transaction([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "FACULTY" } }),
      prisma.user.count({ where: { role: "ADMIN" } }),
      prisma.project.count({ where: { status: "PENDING" } }),
      prisma.project.count({ where: { status: "APPROVED" } }),
      prisma.project.count({ where: { status: "REJECTED" } }),
      prisma.download.count(),
      prisma.comment.count()
    ]);

    res.json({
      success: true,
      data: {
        users: {
          student: totalStudents,
          faculty: totalFaculty,
          admin: totalAdmins,
          total: totalStudents + totalFaculty + totalAdmins
        },
        projects: {
          pending: pendingProjects,
          approved: approvedProjects,
          rejected: rejectedProjects,
          total: pendingProjects + approvedProjects + rejectedProjects
        },
        stats: {
          downloads: totalDownloads,
          comments: totalComments
        }
      }
    });
  } catch (error) {
    console.error("Admin Dashboard Stats Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch dashboard stats" });
  }
};

export const toggleUserDisable = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isDisabled } = req.body;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isDisabled: !!isDisabled }
    });

    // If disabling user, revoke their sessions immediately by deleting refresh tokens
    if (isDisabled) {
      await prisma.refreshToken.deleteMany({ where: { userId: id } });
    }

    createAuditLog(
      req.user?.id || null,
      isDisabled ? "DISABLE_USER" : "ENABLE_USER",
      "User",
      id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({
      success: true,
      message: `User account has been ${isDisabled ? "disabled" : "enabled"} successfully`,
      data: {
        id: updatedUser.id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        isDisabled: updatedUser.isDisabled
      }
    });
  } catch (error) {
    console.error("Toggle User Disable Error:", error);
    res.status(500).json({ success: false, message: "Failed to toggle user status" });
  }
};

export const getAdminProjects = async (req: AuthRequest, res: Response) => {
  try {
    const { status, limit, page } = req.query;
    const take = limit ? parseInt(limit as string) : 50;
    const skip = page ? (parseInt(page as string) - 1) * take : 0;

    const whereClause: any = {};
    if (status) {
      whereClause.status = status as any;
    }

    const [projects, total] = await prisma.$transaction([
      prisma.project.findMany({
        where: whereClause,
        include: {
          owner: { select: { fullName: true, email: true } },
          branch: true,
          category: true
        },
        orderBy: { createdAt: "desc" },
        take,
        skip
      }),
      prisma.project.count({ where: whereClause })
    ]);

    res.json({
      success: true,
      data: projects,
      meta: {
        total,
        page: page ? parseInt(page as string) : 1,
        limit: take
      }
    });
  } catch (error) {
    console.error("Get Admin Projects Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch projects" });
  }
};

export const getAdminReports = async (req: AuthRequest, res: Response) => {
  try {
    const { limit, page } = req.query;
    const take = limit ? parseInt(limit as string) : 50;
    const skip = page ? (parseInt(page as string) - 1) * take : 0;

    // Use ActivityLogs to represent system audit logs
    const [logs, total] = await prisma.$transaction([
      prisma.activityLog.findMany({
        include: {
          user: { select: { fullName: true, email: true, role: true } }
        },
        orderBy: { createdAt: "desc" },
        take,
        skip
      }),
      prisma.activityLog.count()
    ]);

    res.json({
      success: true,
      data: logs,
      meta: {
        total,
        page: page ? parseInt(page as string) : 1,
        limit: take
      }
    });
  } catch (error) {
    console.error("Get Admin Reports Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch reports log" });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;

    const existing = await prisma.category.findUnique({ where: { name } });
    if (existing) {
      return res.status(400).json({ success: false, message: "Category name already exists" });
    }

    const category = await prisma.category.create({
      data: { name, description }
    });

    createAuditLog(
      req.user?.id || null,
      "CREATE_CATEGORY",
      "Category",
      category.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ success: true, message: "Category created successfully", data: category });
  } catch (error) {
    console.error("Create Category Error:", error);
    res.status(500).json({ success: false, message: "Failed to create category" });
  }
};

export const createBranch = async (req: AuthRequest, res: Response) => {
  try {
    const { name, shortName, department } = req.body;

    const branch = await prisma.branch.create({
      data: { name, shortName, department }
    });

    createAuditLog(
      req.user?.id || null,
      "CREATE_BRANCH",
      "Branch",
      branch.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ success: true, message: "Branch created successfully", data: branch });
  } catch (error) {
    console.error("Create Branch Error:", error);
    res.status(500).json({ success: false, message: "Failed to create branch" });
  }
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
  try {
    const { key, value } = req.body;

    const setting = await prisma.systemSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    });

    createAuditLog(
      req.user?.id || null,
      "UPDATE_SYSTEM_SETTING",
      "SystemSetting",
      setting.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "System setting updated successfully", data: setting });
  } catch (error) {
    console.error("Update Settings Error:", error);
    res.status(500).json({ success: false, message: "Failed to update settings" });
  }
};
