import { Router } from "express";
import { 
  getReviews, 
  createReview, 
  updateReview, 
  deleteReview 
} from "../controllers/review.controller";
import { authenticateToken, optionalAuthenticateToken, requireRoles } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validation.middleware";
import { createReviewSchema, updateReviewSchema } from "../validators";

const reviewRouter = Router();

// @ts-ignore
reviewRouter.get("/", optionalAuthenticateToken, getReviews);

// @ts-ignore
reviewRouter.post("/", authenticateToken, requireRoles(["FACULTY", "ADMIN"]), validateRequest(createReviewSchema), createReview);

// @ts-ignore
reviewRouter.put("/:id", authenticateToken, requireRoles(["FACULTY", "ADMIN"]), validateRequest(updateReviewSchema), updateReview);

// @ts-ignore
reviewRouter.delete("/:id", authenticateToken, requireRoles(["FACULTY", "ADMIN"]), deleteReview);

export default reviewRouter;
