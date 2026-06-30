import { Router } from "express";
import { getMe, updateMe, getUserById, deleteUser, getUsers } from "../controllers/user.controller";
import { authenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { updateProfileSchema } from "../validators";

const userRouter = Router();

// @ts-ignore
userRouter.get("/me", authenticateToken, getMe);

// @ts-ignore
userRouter.put("/me", authenticateToken, validateRequest(updateProfileSchema), updateMe);

// @ts-ignore
userRouter.get("/:id", authenticateToken, getUserById);

// @ts-ignore
userRouter.delete("/:id", authenticateToken, deleteUser);

// @ts-ignore
userRouter.get("/", authenticateToken, getUsers);

export default userRouter;
