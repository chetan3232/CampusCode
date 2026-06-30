import { Router } from "express";
import authRouter from "./auth.routes";
import projectRouter from "./project.routes";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/projects", projectRouter);

export default apiRouter;
