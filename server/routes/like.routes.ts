import { Router } from "express";
import { likeProject, unlikeProject, getProjectLikes } from "../controllers/like.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { likeSchema } from "../validators";

const likeRouter = Router();

// @ts-ignore
likeRouter.get("/", optionalAuthenticateToken, getProjectLikes);

// @ts-ignore
likeRouter.post("/", authenticateToken, validateRequest(likeSchema), likeProject);

// @ts-ignore
likeRouter.delete("/", authenticateToken, unlikeProject);

export default likeRouter;
