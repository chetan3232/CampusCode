import rateLimit from "express-rate-limit";

// Rate limiting middleware to protect endpoints
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false, // Disable deprecated headers
  message: {
    success: false,
    message: "Too many requests from this IP, please try again after 15 minutes",
    errors: []
  },
  statusCode: 429,
});
