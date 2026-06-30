import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createAuditLog } from "../middlewares/logger.middleware";

// Helper to convert title to slug with uniqueness
const generateSlug = (title: string): string => {
  const cleanTitle = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  const randomSuffix = Math.random().toString(36).substring(2, 7);
  return `${cleanTitle}-${randomSuffix}`;
};

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const { search, branchId, semester, categoryId, technologyId, status, visibility } = req.query;

    const whereClause: any = {};

    // 1. Search Query
    if (search) {
      const searchStr = search as string;
      whereClause.OR = [
        { title: { contains: searchStr, mode: "insensitive" } },
        { description: { contains: searchStr, mode: "insensitive" } },
        { abstract: { contains: searchStr, mode: "insensitive" } },
        { owner: { fullName: { contains: searchStr, mode: "insensitive" } } }
      ];
    }

    // 2. Filters
    if (branchId) {
      whereClause.branchId = branchId as string;
    }
    if (semester) {
      whereClause.semester = parseInt(semester as string);
    }
    if (categoryId) {
      whereClause.categoryId = categoryId as string;
    }
    if (technologyId) {
      whereClause.technologies = {
        some: {
          technologyId: technologyId as string
        }
      };
    }

    // 3. Status and Visibility Access Control Rules
    // By default, public users only see APPROVED and PUBLIC projects
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    if (currentUserRole === "ADMIN" || currentUserRole === "FACULTY") {
      // Admins and Faculty can see all projects or filter by status if specified
      if (status) {
        whereClause.status = status as any;
      }
    } else {
      // Students and anonymous users:
      // Show only APPROVED projects, or PENDING/REJECTED projects owned by the user
      const defaultStatusCondition = { status: "APPROVED" as any };
      
      if (currentUserId) {
        whereClause.AND = [
          {
            OR: [
              defaultStatusCondition,
              { ownerId: currentUserId }
            ]
          }
        ];
      } else {
        whereClause.status = "APPROVED" as any;
      }
    }

    // Visibility filtering
    if (visibility) {
      whereClause.visibility = visibility as any;
    } else {
      // Default visibility filters:
      // If user is authenticated, they can see PUBLIC and INSTITUTION
      // If user is not authenticated, they can see only PUBLIC
      if (currentUserId) {
        whereClause.visibility = { in: ["PUBLIC", "INSTITUTION"] };
      } else {
        whereClause.visibility = "PUBLIC";
      }
    }

    const projects = await prisma.project.findMany({
      where: whereClause,
      include: {
        owner: {
          select: { id: true, fullName: true, profileImage: true }
        },
        category: true,
        branch: true,
        technologies: {
          include: {
            technology: true
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            downloads: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(projects);
  } catch (error) {
    console.error("Get Projects Error:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
};

export const getProjectById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, fullName: true, email: true, profileImage: true } },
        branch: true,
        category: true,
        guide: { include: { user: { select: { fullName: true } } } },
        members: {
          include: {
            student: { select: { id: true, fullName: true, profileImage: true, email: true } }
          }
        },
        files: true,
        technologies: {
          include: {
            technology: true
          }
        },
        reviews: {
          include: {
            faculty: { include: { user: { select: { fullName: true } } } }
          }
        },
        comments: {
          include: {
            user: { select: { id: true, fullName: true, profileImage: true } }
          },
          orderBy: { createdAt: "asc" }
        },
        _count: {
          select: {
            likes: true,
            bookmarks: true,
            downloads: true
          }
        }
      }
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Access control check for PRIVATE projects
    if (project.visibility === "PRIVATE") {
      const currentUserId = req.user?.id;
      const currentUserRole = req.user?.role;
      const isMember = project.members.some(m => m.studentId === currentUserId);
      const isOwner = project.ownerId === currentUserId;

      if (!isOwner && !isMember && currentUserRole !== "ADMIN") {
        return res.status(403).json({ error: "Access denied. Private project." });
      }
    }

    res.json(project);
  } catch (error) {
    console.error("Get Project By ID Error:", error);
    res.status(500).json({ error: "Failed to fetch project details" });
  }
};

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.user?.id;
    if (!ownerId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const {
      title,
      description,
      abstract,
      branchId,
      semester,
      categoryId,
      guideId,
      visibility,
      githubUrl,
      demoUrl,
      videoUrl,
      license,
      version,
      members, // Array of { studentId, role, contribution }
      technologies // Array of technologyIds
    } = req.body;

    const slug = generateSlug(title);

    // Run transaction
    const project = await prisma.$transaction(async (tx) => {
      // 1. Create project
      const newProject = await tx.project.create({
        data: {
          title,
          slug,
          description,
          abstract,
          branchId,
          semester: parseInt(semester),
          categoryId: categoryId || null,
          guideId: guideId || null,
          ownerId,
          visibility: visibility || "PUBLIC",
          status: "PENDING",
          githubUrl: githubUrl || null,
          demoUrl: demoUrl || null,
          videoUrl: videoUrl || null,
          license: license || null,
          version: version || "1.0.0"
        }
      });

      // 2. Add members if provided
      if (members && Array.isArray(members) && members.length > 0) {
        await tx.projectMember.createMany({
          data: members.map((m: any) => ({
            projectId: newProject.id,
            studentId: m.studentId,
            role: m.role,
            contribution: m.contribution || null
          }))
        });
      }

      // 3. Add technologies if provided
      if (technologies && Array.isArray(technologies) && technologies.length > 0) {
        await tx.projectTechnology.createMany({
          data: technologies.map((techId: string) => ({
            projectId: newProject.id,
            technologyId: techId
          }))
        });
      }

      return newProject;
    });

    res.status(201).json({ message: "Project created successfully", project });
  } catch (error) {
    console.error("Create Project Error:", error);
    res.status(500).json({ error: "Failed to create project" });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    const existingProject = await prisma.project.findUnique({
      where: { id }
    });

    if (!existingProject) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Authorization check
    if (existingProject.ownerId !== currentUserId && currentUserRole !== "ADMIN") {
      return res.status(403).json({ error: "You are not authorized to update this project" });
    }

    const {
      title,
      description,
      abstract,
      branchId,
      semester,
      categoryId,
      guideId,
      visibility,
      status,
      githubUrl,
      demoUrl,
      videoUrl,
      license,
      version,
      members, // Complete array of { studentId, role, contribution }
      technologies // Array of technologyIds
    } = req.body;

    const updatedProject = await prisma.$transaction(async (tx) => {
      // 1. Update project scalar fields
      const p = await tx.project.update({
        where: { id },
        data: {
          title,
          description,
          abstract,
          branchId,
          semester: semester ? parseInt(semester) : undefined,
          categoryId: categoryId || null,
          guideId: guideId || null,
          visibility,
          status: currentUserRole === "ADMIN" || currentUserRole === "FACULTY" ? status : undefined, // Only Admin/Faculty can modify status
          githubUrl: githubUrl || null,
          demoUrl: demoUrl || null,
          videoUrl: videoUrl || null,
          license: license || null,
          version: version || undefined
        }
      });

      // 2. Sync members if provided
      if (members && Array.isArray(members)) {
        // Drop all existing members first
        await tx.projectMember.deleteMany({ where: { projectId: id } });
        
        // Write new ones
        if (members.length > 0) {
          await tx.projectMember.createMany({
            data: members.map((m: any) => ({
              projectId: id,
              studentId: m.studentId,
              role: m.role,
              contribution: m.contribution || null
            }))
          });
        }
      }

      // 3. Sync technologies if provided
      if (technologies && Array.isArray(technologies)) {
        // Drop existing
        await tx.projectTechnology.deleteMany({ where: { projectId: id } });
        
        // Write new ones
        if (technologies.length > 0) {
          await tx.projectTechnology.createMany({
            data: technologies.map((techId: string) => ({
              projectId: id,
              technologyId: techId
            }))
          });
        }
      }

      return p;
    });

    res.json({ message: "Project updated successfully", project: updatedProject });
  } catch (error) {
    console.error("Update Project Error:", error);
    res.status(500).json({ error: "Failed to update project" });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    const existingProject = await prisma.project.findUnique({
      where: { id }
    });

    if (!existingProject) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Authorization check: Only owner or admin can delete
    if (existingProject.ownerId !== currentUserId && currentUserRole !== "ADMIN") {
      return res.status(403).json({ error: "You are not authorized to delete this project" });
    }

    await prisma.project.delete({
      where: { id }
    });

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Delete Project Error:", error);
    res.status(500).json({ error: "Failed to delete project" });
  }
};

export const patchProjectStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const currentUserId = req.user?.id;
    const currentUserRole = req.user?.role;

    if (currentUserRole !== "ADMIN" && currentUserRole !== "FACULTY") {
      return res.status(403).json({ success: false, message: "Access denied. Only Faculty and Admins can update status." });
    }

    const project = await prisma.project.findUnique({
      where: { id }
    });

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    const updatedProject = await prisma.project.update({
      where: { id },
      data: { status: status as any }
    });

    await prisma.notification.create({
      data: {
        userId: project.ownerId,
        title: `Project Status: ${status}`,
        message: `Your project "${project.title}" status has been updated to ${status}.`,
        type: "REVIEW"
      }
    });

    createAuditLog(
      currentUserId || null,
      `UPDATE_STATUS_${status}`,
      "Project",
      id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({
      success: true,
      message: `Project status updated to ${status} successfully`,
      data: updatedProject
    });
  } catch (error) {
    console.error("Patch Project Status Error:", error);
    res.status(500).json({ success: false, message: "Failed to update project status" });
  }
};
