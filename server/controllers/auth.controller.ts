import { Request, Response } from "express";
import prisma from "../prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendVerificationEmail, sendPasswordResetEmail } from "../services/email.service";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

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
      return res.status(400).json({ error: "Email already in use" });
    }

    if (enrollmentNo) {
      const existingEnrollment = await prisma.user.findUnique({ where: { enrollmentNo } });
      if (existingEnrollment) {
        return res.status(400).json({ error: "Enrollment number already registered" });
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
        isVerified: false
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

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
    
    res.status(201).json({ 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        fullName: user.fullName, 
        role: user.role,
        isVerified: user.isVerified 
      },
      message: "Registration successful. Please verify your email."
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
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
      return res.status(400).json({ error: "Invalid or expired OTP" });
    }

    // Mark verified
    await prisma.emailVerification.update({
      where: { id: verification.id },
      data: { verified: true }
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { isVerified: true }
    });

    res.json({ message: "Email verified successfully" });
  } catch (error) {
    console.error("Email Verification Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });

    res.json({ 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        fullName: user.fullName, 
        role: user.role,
        isVerified: user.isVerified 
      } 
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  // Since we use stateless JWTs, frontend simply discards the token.
  // We can return a success message or clear a cookie if cookies were used.
  res.json({ message: "Logged out successfully" });
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Avoid enumerating users by saying "If user exists, email will be sent"
      return res.json({ message: "If this email is registered, a password reset link has been sent." });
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

    res.json({ message: "If this email is registered, a password reset link has been sent." });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res.status(500).json({ error: "Server error" });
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
      return res.status(400).json({ error: "Invalid, expired or already used token" });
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
      })
    ]);

    res.json({ message: "Password has been reset successfully" });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
