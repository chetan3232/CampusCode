import { Router } from "express";
import { getProjects, getProjectById, createProject, updateProject, deleteProject } from "../controllers/project.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";

const projectRouter = Router();

// @ts-ignore
projectRouter.get("/", optionalAuthenticateToken, getProjects);
// @ts-ignore
projectRouter.get("/:id", optionalAuthenticateToken, getProjectById);
// @ts-ignore
projectRouter.post("/", authenticateToken, createProject);
// @ts-ignore
projectRouter.put("/:id", authenticateToken, updateProject);
// @ts-ignore
projectRouter.delete("/:id", authenticateToken, deleteProject);

export default projectRouter;
