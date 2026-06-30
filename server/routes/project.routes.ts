import { Router } from "express";
import { getProjectById, getProjects } from "../controllers/project.controller";

const projectRouter = Router();

// @ts-ignore
projectRouter.get("/", getProjects);
// @ts-ignore
projectRouter.get("/:id", getProjectById);

projectRouter.post("/", (req, res) => {
  res.json({ message: "Create project" });
});

export default projectRouter;
