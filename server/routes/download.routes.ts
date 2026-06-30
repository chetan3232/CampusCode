import { Router } from "express";
import { recordDownload, getDownloads, getDownloadHistory } from "../controllers/download.controller";
import { authenticateToken, optionalAuthenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { downloadSchema } from "../validators";

const downloadRouter = Router();

// GET history - must be authenticated (placed before general listing to avoid clashes)
// @ts-ignore
downloadRouter.get("/history", authenticateToken, getDownloadHistory);

// GET all downloads list - only admin
// @ts-ignore
downloadRouter.get("/", authenticateToken, getDownloads);

// POST record download - optionally authenticated
// @ts-ignore
downloadRouter.post("/", optionalAuthenticateToken, validateRequest(downloadSchema), recordDownload);

export default downloadRouter;
