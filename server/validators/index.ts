import { z } from "zod";

// --- Auth Validators ---
export const registerSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid college email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    fullName: z.string().min(1, "Full name is required"),
    role: z.enum(["STUDENT", "FACULTY", "ADMIN"]).optional(),
    enrollmentNo: z.string().optional(),
    branchId: z.string().uuid("Invalid branch ID").optional(),
    semester: z.number().int().min(1).max(8).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid college email address"),
    password: z.string().min(1, "Password is required"),
  }),
});

export const verifyEmailSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid college email address"),
    otp: z.string().length(6, "OTP must be exactly 6 digits"),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid college email address"),
  }),
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().min(1, "Token is required"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
  }),
});

// --- User Validators ---
export const updateProfileSchema = z.object({
  body: z.object({
    fullName: z.string().min(1, "Full name is required").optional(),
    bio: z.string().max(500, "Bio cannot exceed 500 characters").nullable().optional(),
    githubUrl: z.string().url("Invalid GitHub URL").or(z.literal("")).nullable().optional(),
    linkedinUrl: z.string().url("Invalid LinkedIn URL").or(z.literal("")).nullable().optional(),
    portfolioUrl: z.string().url("Invalid Portfolio URL").or(z.literal("")).nullable().optional(),
    branchId: z.string().uuid("Invalid branch ID").nullable().optional(),
    semester: z.number().int().min(1).max(8).nullable().optional(),
    profileImage: z.string().nullable().optional(),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(6, "New password must be at least 6 characters").optional(),
  }),
});

// --- Project Validators ---
const memberSchema = z.object({
  studentId: z.string().uuid("Invalid student ID"),
  role: z.string().min(1, "Role is required"),
  contribution: z.string().optional(),
});

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(100),
    description: z.string().min(10, "Description must be at least 10 characters"),
    abstract: z.string().optional(),
    branchId: z.string().uuid("Invalid branch ID"),
    semester: z.number().int().min(1).max(8),
    categoryId: z.string().uuid("Invalid category ID").optional(),
    guideId: z.string().uuid("Invalid guide ID").optional(),
    visibility: z.enum(["PUBLIC", "PRIVATE", "INSTITUTION"]).optional(),
    githubUrl: z.string().url("Invalid GitHub URL").or(z.literal("")).nullable().optional(),
    demoUrl: z.string().url("Invalid Demo URL").or(z.literal("")).nullable().optional(),
    videoUrl: z.string().url("Invalid Video URL").or(z.literal("")).nullable().optional(),
    license: z.string().optional(),
    version: z.string().optional(),
    members: z.array(memberSchema).optional(),
    technologies: z.array(z.string().uuid("Invalid technology ID")).optional(),
  }),
});

export const updateProjectSchema = z.object({
  body: createProjectSchema.shape.body.partial().extend({
    status: z.enum(["PENDING", "REVIEWING", "APPROVED", "REJECTED"]).optional(),
  }),
});

export const updateProjectStatusSchema = z.object({
  body: z.object({
    status: z.enum(["PENDING", "REVIEWING", "APPROVED", "REJECTED"]),
  }),
});

// --- Faculty Review Validators ---
export const createReviewSchema = z.object({
  body: z.object({
    projectId: z.string().uuid("Invalid project ID"),
    rating: z.number().int().min(1).max(5),
    innovation: z.number().int().min(1).max(5),
    coding: z.number().int().min(1).max(5),
    documentation: z.number().int().min(1).max(5),
    ui: z.number().int().min(1).max(5),
    remarks: z.string().max(1000).optional(),
    status: z.enum(["DRAFT", "SUBMITTED"]).optional(),
  }),
});

export const updateReviewSchema = z.object({
  body: createReviewSchema.shape.body.partial().omit({ projectId: true }),
});

// --- Comment Validators ---
export const createCommentSchema = z.object({
  body: z.object({
    projectId: z.string().uuid("Invalid project ID"),
    content: z.string().min(1, "Comment content cannot be empty").max(1000),
    parentComment: z.string().uuid().optional(),
  }),
});

export const updateCommentSchema = z.object({
  body: z.object({
    content: z.string().min(1, "Comment content cannot be empty").max(1000),
  }),
});

// --- Likes, Bookmarks, Downloads ---
export const likeSchema = z.object({
  body: z.object({
    projectId: z.string().uuid("Invalid project ID"),
  }),
});

export const bookmarkSchema = z.object({
  body: z.object({
    projectId: z.string().uuid("Invalid project ID"),
  }),
});

export const downloadSchema = z.object({
  body: z.object({
    projectId: z.string().uuid("Invalid project ID"),
  }),
});

// --- Admin Validators ---
export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").max(50),
    description: z.string().max(200).optional(),
  }),
});

export const createBranchSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").max(100),
    shortName: z.string().min(1, "Short name is required").max(10),
    department: z.string().min(1, "Department is required").max(100),
  }),
});

export const systemSettingsSchema = z.object({
  body: z.object({
    key: z.string().min(1, "Key is required"),
    value: z.string().min(1, "Value is required"),
  }),
});
