import { Router } from "express";
import { uploadFile, getFileById, downloadFile, deleteFile } from "../controllers/file.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";

const fileRouter = Router();

// @ts-ignore
fileRouter.post("/upload", authenticateToken, upload.single("file"), uploadFile);
// @ts-ignore
fileRouter.get("/:id", optionalAuthenticateToken, getFileById);
// @ts-ignore
fileRouter.get("/:id/download", optionalAuthenticateToken, downloadFile);
// @ts-ignore
fileRouter.delete("/:id", authenticateToken, deleteFile);

export default fileRouter;
