import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";
import fs from "fs";
import path from "path";

// Helper to map extensions to FileType enum
const mapExtensionToFileType = (ext: string): "ZIP" | "PDF" | "PPT" | "DOC" | "IMAGE" | "OTHER" => {
  const extension = ext.toLowerCase();
  if ([".zip", ".rar", ".7z"].includes(extension)) return "ZIP";
  if (extension === ".pdf") return "PDF";
  if ([".ppt", ".pptx"].includes(extension)) return "PPT";
  if ([".doc", ".docx"].includes(extension)) return "DOC";
  if ([".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extension)) return "IMAGE";
  return "OTHER";
};

export const uploadFile = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserId = req.user?.id;
    const { projectId } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file was uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const fileType = mapExtensionToFileType(ext);
    const fileSize = req.file.size;

    // Dynamic size validation as per PRD specifications
    const limits: Record<string, number> = {
      ZIP: 500 * 1024 * 1024,   // 500MB
      PDF: 50 * 1024 * 1024,    // 50MB
      PPT: 50 * 1024 * 1024,    // 50MB (PPTX)
      DOC: 50 * 1024 * 1024,    // 50MB (DOCX)
      IMAGE: 10 * 1024 * 1024,  // 10MB (PNG/JPEG)
      OTHER: 50 * 1024 * 1024,  // 50MB fallback
    };

    const maxLimit = limits[fileType] || limits.OTHER;

    if (fileSize > maxLimit) {
      fs.unlinkSync(req.file.path);
      return res.status(413).json({
        success: false,
        message: `File size too large. Maximum size for ${fileType} files is ${maxLimit / (1024 * 1024)}MB.`
      });
    }

    if (!projectId) {
      // If project ID is missing, clean up the uploaded file to avoid orphaned files
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "projectId is required" });
    }

    // Verify project exists and belongs to the user
    const project = await prisma.project.findUnique({
      where: { id: projectId }
    });

    if (!project) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: "Project not found" });
    }

    if (project.ownerId !== currentUserId && req.user?.role !== "ADMIN") {
      fs.unlinkSync(req.file.path);
      return res.status(403).json({ error: "You are not authorized to upload files to this project" });
    }



    // Save metadata in database
    // Store relative path for flexibility
    const relativePath = path.relative(process.cwd(), req.file.path).replace(/\\/g, "/");

    const projectFile = await prisma.projectFile.create({
      data: {
        projectId,
        type: fileType,
        fileName: req.file.originalname,
        filePath: relativePath,
        fileSize: req.file.size,
        mimeType: req.file.mimetype
      }
    });

    res.status(201).json({ message: "File uploaded and registered successfully", file: projectFile });
  } catch (error) {
    console.error("Upload File Error:", error);
    // Cleanup file if error occurs after multer saved it
    if (req.file && fs.existsSync(req.file.path)) {
      try { fs.unlinkSync(req.file.path); } catch (e) {}
    }
    res.status(500).json({ error: "Failed to upload file" });
  }
};

export const getFileById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const fileRecord = await prisma.projectFile.findUnique({
      where: { id },
      include: { project: true }
    });

    if (!fileRecord) {
      return res.status(404).json({ error: "File record not found" });
    }

    // Check project visibility access control
    if (fileRecord.project.visibility === "PRIVATE") {
      const currentUserId = req.user?.id;
      const currentUserRole = req.user?.role;
      if (fileRecord.project.ownerId !== currentUserId && currentUserRole !== "ADMIN") {
        return res.status(403).json({ error: "Access denied. Private project file." });
      }
    }

    // Return the database metadata record
    res.json(fileRecord);
  } catch (error) {
    console.error("Get File Record Error:", error);
    res.status(500).json({ error: "Failed to fetch file metadata" });
  }
};

export const downloadFile = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const fileRecord = await prisma.projectFile.findUnique({
      where: { id },
      include: { project: true }
    });

    if (!fileRecord) {
      return res.status(404).json({ error: "File not found" });
    }

    // Check project visibility access control
    if (fileRecord.project.visibility === "PRIVATE") {
      const currentUserId = req.user?.id;
      const currentUserRole = req.user?.role;
      if (fileRecord.project.ownerId !== currentUserId && currentUserRole !== "ADMIN") {
        return res.status(403).json({ error: "Access denied. Private project file." });
      }
    }

    const fullFilePath = path.join(process.cwd(), fileRecord.filePath);
    if (!fs.existsSync(fullFilePath)) {
      return res.status(404).json({ error: "Physical file not found on disk" });
    }

    res.download(fullFilePath, fileRecord.fileName);
  } catch (error) {
    console.error("Download File Error:", error);
    res.status(500).json({ error: "Failed to download file" });
  }
};

export const deleteFile = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id;

    const fileRecord = await prisma.projectFile.findUnique({
      where: { id },
      include: { project: true }
    });

    if (!fileRecord) {
      return res.status(404).json({ error: "File not found" });
    }

    // Authorize: Only project owner or Admin can delete
    if (fileRecord.project.ownerId !== currentUserId && req.user?.role !== "ADMIN") {
      return res.status(403).json({ error: "You are not authorized to delete files from this project" });
    }

    // 1. Delete physical file from disk
    const fullFilePath = path.join(process.cwd(), fileRecord.filePath);
    if (fs.existsSync(fullFilePath)) {
      fs.unlinkSync(fullFilePath);
    }

    // 2. Delete database entry
    await prisma.projectFile.delete({
      where: { id }
    });

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    console.error("Delete File Error:", error);
    res.status(500).json({ error: "Failed to delete file" });
  }
};
