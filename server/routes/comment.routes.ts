import { Router } from "express";
import { 
  createComment, 
  updateComment, 
  deleteComment,
  getComments 
} from "../controllers/comment.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { createCommentSchema, updateCommentSchema } from "../validators";

const commentRouter = Router();

// GET comments for a project - allows public users to read comments
// @ts-ignore
commentRouter.get("/", optionalAuthenticateToken, getComments);

// @ts-ignore
commentRouter.post("/", authenticateToken, validateRequest(createCommentSchema), createComment);

// @ts-ignore
commentRouter.put("/:id", authenticateToken, validateRequest(updateCommentSchema), updateComment);

// @ts-ignore
commentRouter.delete("/:id", authenticateToken, deleteComment);

export default commentRouter;
