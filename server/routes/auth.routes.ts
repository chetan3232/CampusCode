import { Router } from "express";
import { register, login, logout, verifyEmail, forgotPassword, resetPassword } from "../controllers/auth.controller";

const authRouter = Router();

// @ts-ignore
authRouter.post("/register", register);
// @ts-ignore
authRouter.post("/login", login);
// @ts-ignore
authRouter.post("/verify-email", verifyEmail);
// @ts-ignore
authRouter.post("/forgot-password", forgotPassword);
// @ts-ignore
authRouter.post("/reset-password", resetPassword);
// @ts-ignore
authRouter.post("/logout", logout);

export default authRouter;
