import { Router } from "express";
import { 
  getProjects, 
  getProjectById, 
  createProject, 
  updateProject, 
  deleteProject,
  patchProjectStatus 
} from "../controllers/project.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { 
  createProjectSchema, 
  updateProjectSchema, 
  updateProjectStatusSchema 
} from "../validators";

const projectRouter = Router();

// @ts-ignore
projectRouter.get("/", optionalAuthenticateToken, getProjects);

// @ts-ignore
projectRouter.get("/:id", optionalAuthenticateToken, getProjectById);

// @ts-ignore
projectRouter.post("/", authenticateToken, validateRequest(createProjectSchema), createProject);

// @ts-ignore
projectRouter.put("/:id", authenticateToken, validateRequest(updateProjectSchema), updateProject);

// @ts-ignore
projectRouter.delete("/:id", authenticateToken, deleteProject);

// @ts-ignore
projectRouter.patch("/:id/status", authenticateToken, validateRequest(updateProjectStatusSchema), patchProjectStatus);

export default projectRouter;
