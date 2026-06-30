import { Router } from "express";
import { 
  register, 
  login, 
  logout, 
  verifyEmail, 
  forgotPassword, 
  resetPassword,
  refresh 
} from "../controllers/auth.controller";
import { validateRequest } from "../middlewares/validation.middleware";
import {
  registerSchema,
  loginSchema,
  verifyEmailSchema,
  forgotPasswordSchema,
  resetPasswordSchema
} from "../validators";

const authRouter = Router();

// @ts-ignore
authRouter.post("/register", validateRequest(registerSchema), register);

// @ts-ignore
authRouter.post("/login", validateRequest(loginSchema), login);

// @ts-ignore
authRouter.post("/verify-email", validateRequest(verifyEmailSchema), verifyEmail);

// @ts-ignore
authRouter.post("/forgot-password", validateRequest(forgotPasswordSchema), forgotPassword);

// @ts-ignore
authRouter.post("/reset-password", validateRequest(resetPasswordSchema), resetPassword);

// @ts-ignore
authRouter.post("/refresh", refresh);

// @ts-ignore
authRouter.post("/logout", logout);

export default authRouter;
