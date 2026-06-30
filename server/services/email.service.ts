import nodemailer from "nodemailer";

// Read SMTP configurations from environment
const smtpHost = process.env.SMTP_HOST || "smtp.mailtrap.io";
const smtpPort = parseInt(process.env.SMTP_PORT || "2525");
const smtpUser = process.env.SMTP_USER || "";
const smtpPass = process.env.SMTP_PASS || "";

// Create transporter
const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  auth: smtpUser && smtpPass ? {
    user: smtpUser,
    pass: smtpPass
  } : undefined,
  secure: smtpPort === 465, // Use SSL for 465, otherwise STARTTLS
});

export const sendVerificationEmail = async (toEmail: string, otp: string): Promise<boolean> => {
  try {
    const mailOptions = {
      from: `"CampusCode System" <noreply@campuscode.edu>`,
      to: toEmail,
      subject: "CampusCode - Email Verification OTP",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2 style="color: #4F46E5; text-align: center;">Verify Your CampusCode Account</h2>
          <p>Hello,</p>
          <p>Thank you for registering on CampusCode. Please use the following One-Time Password (OTP) to complete your email verification process. This OTP is valid for 15 minutes.</p>
          <div style="font-size: 24px; font-weight: bold; text-align: center; padding: 15px; background-color: #F3F4F6; border-radius: 6px; letter-spacing: 4px; margin: 20px 0; color: #1F2937;">
            ${otp}
          </div>
          <p>If you did not initiate this request, please ignore this email.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
          <p style="font-size: 12px; color: #9CA3AF; text-align: center;">This is an automated system email. Please do not reply.</p>
        </div>
      `
    };

    if (!smtpUser || !smtpPass) {
      console.log(`[Email Mock] Verification email sent to ${toEmail}. OTP is: ${otp}`);
      return true;
    }

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending verification email:", error);
    return false;
  }
};

export const sendPasswordResetEmail = async (toEmail: string, token: string): Promise<boolean> => {
  try {
    const resetLink = `http://localhost:3000/reset-password?token=${token}`;
    const mailOptions = {
      from: `"CampusCode System" <noreply@campuscode.edu>`,
      to: toEmail,
      subject: "CampusCode - Password Reset Request",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2 style="color: #DC2626; text-align: center;">Password Reset Request</h2>
          <p>Hello,</p>
          <p>We received a request to reset the password for your CampusCode account. Click the button below to set a new password. This link is valid for 1 hour.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}" style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
          </div>
          <p>Or copy and paste this URL into your browser:</p>
          <p style="word-break: break-all; font-size: 14px; color: #4F46E5;">${resetLink}</p>
          <p>If you did not request this, you can safely ignore this email.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
          <p style="font-size: 12px; color: #9CA3AF; text-align: center;">This is an automated system email. Please do not reply.</p>
        </div>
      `
    };

    if (!smtpUser || !smtpPass) {
      console.log(`[Email Mock] Password reset link sent to ${toEmail}. Link is: ${resetLink}`);
      return true;
    }

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending password reset email:", error);
    return false;
  }
};
