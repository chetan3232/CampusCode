import { Router } from "express";
import { getReviews, createReview, updateReview } from "../controllers/review.controller";
import { authenticateToken, optionalAuthenticateToken, requireRoles } from "../middlewares/auth.middleware";

const reviewRouter = Router();

// @ts-ignore
reviewRouter.get("/", optionalAuthenticateToken, getReviews);
// @ts-ignore
reviewRouter.post("/", authenticateToken, requireRoles(["FACULTY", "ADMIN"]), createReview);
// @ts-ignore
reviewRouter.put("/:id", authenticateToken, requireRoles(["FACULTY", "ADMIN"]), updateReview);

export default reviewRouter;
