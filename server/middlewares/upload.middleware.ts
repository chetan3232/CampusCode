import multer from "multer";
import path from "path";
import fs from "fs";

// Base upload directory
const UPLOAD_BASE_DIR = path.join(process.cwd(), "uploads");

// Ensure directory exists helper
const ensureDir = (dirPath: string) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let destSubDir = "temp";
    const ext = path.extname(file.originalname).toLowerCase();
    
    // Determine folder by file extension
    if ([".zip", ".rar", ".7z"].includes(ext)) {
      destSubDir = "projects";
    } else if ([".pdf", ".doc", ".docx"].includes(ext)) {
      destSubDir = "documents";
    } else if ([".ppt", ".pptx"].includes(ext)) {
      destSubDir = "presentations";
    } else if ([".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)) {
      // Check if it's profile image upload
      if (file.fieldname === "avatar" || file.fieldname === "profile_image") {
        destSubDir = path.join("images", "avatars");
      } else {
        destSubDir = "images";
      }
    }

    const fullDirPath = path.join(UPLOAD_BASE_DIR, destSubDir);
    ensureDir(fullDirPath);
    cb(null, fullDirPath);
  },
  filename: (req, file, cb) => {
    // Unique filename: timestamp + random number + sanitized original name
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const sanitizedOriginal = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
    cb(null, `${uniqueSuffix}-${sanitizedOriginal}`);
  }
});

// File validation filter
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedExtensions = [
    ".zip", ".rar", ".7z", // ZIP
    ".pdf",                // PDF
    ".ppt", ".pptx",       // PPT
    ".doc", ".docx",       // DOC
    ".jpg", ".jpeg", ".png", ".webp", ".gif" // IMAGE
  ];
  
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type. Supported types: ZIP, PDF, PPT, DOC, IMAGE. Received: ${ext}`));
  }
};

// Expose multer upload middleware configuration
export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 500 * 1024 * 1024 // 500 MB max limit (specifically for ZIP files)
  }
});
