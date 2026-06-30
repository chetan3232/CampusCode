import { Router } from "express";
import { addBookmark, getBookmarks, removeBookmark } from "../controllers/bookmark.controller";
import { authenticateToken } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { bookmarkSchema } from "../validators";

const bookmarkRouter = Router();

// @ts-ignore
bookmarkRouter.get("/", authenticateToken, getBookmarks);

// @ts-ignore
bookmarkRouter.post("/", authenticateToken, validateRequest(bookmarkSchema), addBookmark);

// @ts-ignore
bookmarkRouter.delete("/", authenticateToken, removeBookmark);

export default bookmarkRouter;
