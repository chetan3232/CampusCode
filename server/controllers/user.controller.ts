import { Response } from "express";
import prisma from "../prisma";
import bcrypt from "bcryptjs";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        fullName: true,
        email: true,
        enrollmentNo: true,
        role: true,
        branchId: true,
        semester: true,
        profileImage: true,
        bio: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
        isVerified: true,
        isDisabled: true,
        createdAt: true,
        updatedAt: true,
        branch: true
      }
    });

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, data: user });
  } catch (error) {
    console.error("Get Me Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateMe = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const {
      fullName,
      bio,
      githubUrl,
      linkedinUrl,
      portfolioUrl,
      branchId,
      semester,
      profileImage,
      currentPassword,
      newPassword
    } = req.body;

    // Fetch user first
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const updateData: any = {};

    if (fullName !== undefined) updateData.fullName = fullName;
    if (bio !== undefined) updateData.bio = bio;
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
    if (linkedinUrl !== undefined) updateData.linkedinUrl = linkedinUrl;
    if (portfolioUrl !== undefined) updateData.portfolioUrl = portfolioUrl;
    if (branchId !== undefined) updateData.branchId = branchId;
    if (semester !== undefined) updateData.semester = semester;
    if (profileImage !== undefined) updateData.profileImage = profileImage;

    // Password change verification
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ success: false, message: "Current password is required to change password" });
      }

      const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isValid) {
        return res.status(400).json({ success: false, message: "Invalid current password" });
      }

      updateData.passwordHash = await bcrypt.hash(newPassword, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        branchId: true,
        semester: true,
        profileImage: true,
        bio: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
        isVerified: true
      }
    });

    // Invalidate session values on password update
    if (newPassword) {
      await prisma.refreshToken.deleteMany({ where: { userId } });
    }

    // Audit log
    createAuditLog(
      userId,
      newPassword ? "CHANGE_PASSWORD" : "UPDATE_PROFILE",
      "User",
      userId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({
      success: true,
      message: newPassword ? "Password changed successfully" : "Profile updated successfully",
      data: updatedUser
    });
  } catch (error) {
    console.error("Update Me Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getUserById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        role: true,
        branchId: true,
        semester: true,
        profileImage: true,
        bio: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
        createdAt: true,
        branch: true,
        ownedProjects: {
          where: { status: "APPROVED", visibility: "PUBLIC" },
          select: { id: true, title: true, slug: true, createdAt: true }
        }
      }
    });

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, data: user });
  } catch (error) {
    console.error("Get User ID Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    // Authorization: User deleting themselves or Admin deleting someone
    if (id !== currentUserId && currentUserRole !== "ADMIN") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const existingUser = await prisma.user.findUnique({ where: { id } });
    if (!existingUser) return res.status(404).json({ success: false, message: "User not found" });

    await prisma.user.delete({ where: { id } });

    // Audit Log
    createAuditLog(
      currentUserId || null,
      "DELETE_USER",
      "User",
      id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserRole = req.user?.role;
    if (currentUserRole !== "ADMIN") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { role, limit, page } = req.query;
    const take = limit ? parseInt(limit as string) : 50;
    const skip = page ? (parseInt(page as string) - 1) * take : 0;

    const whereClause: any = {};
    if (role) {
      whereClause.role = role as any;
    }

    const [users, total] = await prisma.$transaction([
      prisma.user.findMany({
        where: whereClause,
        select: {
          id: true,
          fullName: true,
          email: true,
          enrollmentNo: true,
          role: true,
          isVerified: true,
          isDisabled: true,
          createdAt: true
        },
        orderBy: { createdAt: "desc" },
        take,
        skip
      }),
      prisma.user.count({ where: whereClause })
    ]);

    res.json({
      success: true,
      data: users,
      meta: {
        total,
        page: page ? parseInt(page as string) : 1,
        limit: take
      }
    });
  } catch (error) {
    console.error("Get Users Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
