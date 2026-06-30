import { Router } from "express";
import { createComment, updateComment, deleteComment } from "../controllers/comment.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const commentRouter = Router();

// @ts-ignore
commentRouter.post("/", authenticateToken, createComment);
// @ts-ignore
commentRouter.put("/:id", authenticateToken, updateComment);
// @ts-ignore
commentRouter.delete("/:id", authenticateToken, deleteComment);

export default commentRouter;
