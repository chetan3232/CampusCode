import { Request, Response } from "express";
import prisma from "../prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendVerificationEmail, sendPasswordResetEmail } from "../services/email.service";
import { createAuditLog } from "../middlewares/logger.middleware";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "fallback-refresh-secret";

// Helper to generate 6-digit numeric OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, fullName, role, enrollmentNo, branchId, semester } = req.body;
    
    // Check existing
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already in use" });
    }

    if (enrollmentNo) {
      const existingEnrollment = await prisma.user.findUnique({ where: { enrollmentNo } });
      if (existingEnrollment) {
        return res.status(400).json({ success: false, message: "Enrollment number already registered" });
      }
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        passwordHash,
        role: role || "STUDENT",
        enrollmentNo: enrollmentNo || null,
        branchId: branchId || null,
        semester: semester ? parseInt(semester) : null,
        isVerified: false,
        isDisabled: false
      }
    });

    // Generate Verification OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins expiry
    
    await prisma.emailVerification.create({
      data: {
        userId: user.id,
        otp,
        expiresAt
      }
    });

    // Send email
    await sendVerificationEmail(user.email, otp);

    // Generate JWT Access & Refresh Tokens
    const accessToken = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "15m" });
    const refreshTokenValue = jwt.sign({ id: user.id }, JWT_REFRESH_SECRET, { expiresIn: "7d" });
    const refreshExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    // Save refresh token in DB
    await prisma.refreshToken.create({
      data: {
        token: refreshTokenValue,
        userId: user.id,
        expiresAt: refreshExpiresAt
      }
    });

    // Audit Log
    createAuditLog(
      user.id,
      "REGISTER",
      "User",
      user.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.status(201).json({ 
      success: true,
      message: "Registration successful. Please verify your email.",
      data: {
        accessToken, 
        refreshToken: refreshTokenValue,
        user: { 
          id: user.id, 
          email: user.email, 
          fullName: user.fullName, 
          role: user.role,
          isVerified: user.isVerified 
        }
      }
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Find the latest unused OTP for user
    const verification = await prisma.emailVerification.findFirst({
      where: {
        userId: user.id,
        otp,
        verified: false,
        expiresAt: { gte: new Date() }
      },
      orderBy: { expiresAt: "desc" }
    });

    if (!verification) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
    }

    // Mark verified
    await prisma.$transaction([
      prisma.emailVerification.update({
        where: { id: verification.id },
        data: { verified: true }
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { isVerified: true }
      })
    ]);

    // Audit Log
    createAuditLog(
      user.id,
      "VERIFY_EMAIL",
      "User",
      user.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    console.error("Email Verification Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });

    // Check if account is disabled
    if (user.isDisabled) {
      return res.status(403).json({
        success: false,
        message: "Your account has been disabled. Please contact the administrator."
      });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return res.status(401).json({ success: false, message: "Invalid credentials" });

    // Generate JWT Access & Refresh Tokens
    const accessToken = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "15m" });
    const refreshTokenValue = jwt.sign({ id: user.id }, JWT_REFRESH_SECRET, { expiresIn: "7d" });
    const refreshExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    // Save refresh token in DB
    await prisma.refreshToken.create({
      data: {
        token: refreshTokenValue,
        userId: user.id,
        expiresAt: refreshExpiresAt
      }
    });

    // Audit Log
    createAuditLog(
      user.id,
      "LOGIN",
      "User",
      user.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ 
      success: true,
      message: "Login successful",
      data: {
        accessToken, 
        refreshToken: refreshTokenValue,
        user: { 
          id: user.id, 
          email: user.email, 
          fullName: user.fullName, 
          role: user.role,
          isVerified: user.isVerified 
        }
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      // Remove refresh token from DB to revoke session
      await prisma.refreshToken.deleteMany({
        where: { token: refreshToken }
      });
    }
    
    res.json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: "Refresh token is required" });
    }

    // Find token in DB
    const dbToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true }
    });

    if (!dbToken || dbToken.expiresAt < new Date()) {
      return res.status(401).json({ success: false, message: "Invalid or expired refresh token" });
    }

    // Verify token payload
    let decoded: any;
    try {
      decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid refresh token signature" });
    }

    // Make sure user is not disabled
    if (dbToken.user.isDisabled) {
      return res.status(403).json({ success: false, message: "User account is disabled" });
    }

    // Generate new Access & Refresh tokens
    const newAccessToken = jwt.sign({ id: dbToken.user.id, role: dbToken.user.role }, JWT_SECRET, { expiresIn: "15m" });
    const newRefreshTokenValue = jwt.sign({ id: dbToken.user.id }, JWT_REFRESH_SECRET, { expiresIn: "7d" });
    const refreshExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    // Rotate refresh token: Delete old token and insert new one
    await prisma.$transaction([
      prisma.refreshToken.delete({ where: { id: dbToken.id } }),
      prisma.refreshToken.create({
        data: {
          token: newRefreshTokenValue,
          userId: dbToken.userId,
          expiresAt: refreshExpiresAt
        }
      })
    ]);

    res.json({
      success: true,
      message: "Token refreshed successfully",
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshTokenValue
      }
    });
  } catch (error) {
    console.error("Token Refresh Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Avoid user enumeration
      return res.json({ success: true, message: "If this email is registered, a password reset link has been sent." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour expiry

    // Save token
    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token,
        expiresAt
      }
    });

    // Send reset email
    await sendPasswordResetEmail(user.email, token);

    // Audit Log
    createAuditLog(
      user.id,
      "FORGOT_PASSWORD",
      "User",
      user.id,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    res.json({ success: true, message: "If this email is registered, a password reset link has been sent." });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;

    const resetTokenRecord = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!resetTokenRecord || resetTokenRecord.used || resetTokenRecord.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: "Invalid, expired or already used token" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Update password & mark token as used in a transaction
    await prisma.$transaction([
      prisma.user.update({
        where: { id: resetTokenRecord.userId },
        data: { passwordHash }
      }),
      prisma.passwordResetToken.update({
        where: { id: resetTokenRecord.id },
        data: { used: true }
      }),
      // Invalidate all active sessions upon password reset
      prisma.refreshToken.deleteMany({
        where: { userId: resetTokenRecord.userId }
      })
    ]);

    // Audit Log
    createAuditLog(
      resetTokenRecord.userId,
      "RESET_PASSWORD",
      "User",
      resetTokenRecord.userId,
      req.ip || req.socket.remoteAddress || undefined,
      req.headers["user-agent"] || undefined
    );

    // Push notification to user
    await prisma.notification.create({
      data: {
        userId: resetTokenRecord.userId,
        title: "Password Changed",
        message: "Your account password was successfully reset.",
        type: "SYSTEM"
      }
    });

    res.json({ success: true, message: "Password has been reset successfully. All active sessions have been signed out." });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
