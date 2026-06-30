import { Router } from "express";
import authRouter from "./auth.routes";
import projectRouter from "./project.routes";
import fileRouter from "./file.routes";
import reviewRouter from "./review.routes";
import commentRouter from "./comment.routes";
import notificationRouter from "./notification.routes";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/projects", projectRouter);
apiRouter.use("/files", fileRouter);
apiRouter.use("/reviews", reviewRouter);
apiRouter.use("/comments", commentRouter);
apiRouter.use("/notifications", notificationRouter);

export default apiRouter;
