import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Determine status code
  const statusCode = err.status || err.statusCode || 500;
  
  // Log the error
  const logMessage = `${req.method} ${req.path} - Error: ${err.message || "Unknown error"}`;
  if (statusCode >= 500) {
    logger.error(logMessage, err);
  } else {
    logger.warning(logMessage);
  }

  // Respond using standard error format
  res.status(statusCode).json({
    success: false,
    message: err.message || "An unexpected error occurred",
    errors: err.errors || []
  });
};
