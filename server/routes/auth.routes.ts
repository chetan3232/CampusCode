import { Router } from "express";
import { login, register } from "../controllers/auth.controller";

const authRouter = Router();

// @ts-ignore
authRouter.post("/register", register);
// @ts-ignore
authRouter.post("/login", login);

authRouter.post("/logout", (req, res) => {
  res.json({ message: "Logout endpoint" });
});

export default authRouter;
