import { Router } from "express";
import authRouter from "./auth.routes";
import userRouter from "./user.routes";
import projectRouter from "./project.routes";
import fileRouter from "./file.routes";
import reviewRouter from "./review.routes";
import commentRouter from "./comment.routes";
import likeRouter from "./like.routes";
import bookmarkRouter from "./bookmark.routes";
import downloadRouter from "./download.routes";
import notificationRouter from "./notification.routes";
import adminRouter from "./admin.routes";
import analyticsRouter from "./analytics.routes";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/projects", projectRouter);
apiRouter.use("/files", fileRouter);
apiRouter.use("/reviews", reviewRouter);
apiRouter.use("/comments", commentRouter);
apiRouter.use("/likes", likeRouter);
apiRouter.use("/bookmarks", bookmarkRouter);
apiRouter.use("/downloads", downloadRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/admin", adminRouter);
apiRouter.use("/analytics", analyticsRouter);

export default apiRouter;
